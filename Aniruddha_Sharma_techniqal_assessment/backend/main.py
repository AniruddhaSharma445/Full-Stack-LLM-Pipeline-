# main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any, Optional
import openai
import json
from collections import defaultdict, deque

app = FastAPI(title="PipelineAI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Models ──────────────────────────────────────────────────────────────────

class PipelineRequest(BaseModel):
    nodes: list[dict]
    edges: list[dict]
    api_key: Optional[str] = None


# ── Helpers ─────────────────────────────────────────────────────────────────

def build_graph(nodes: list[dict], edges: list[dict]):
    """Build adjacency lists and in-degree map."""
    node_ids = {n["id"] for n in nodes}
    adj = defaultdict(list)       # nodeId -> [nodeId, ...]
    in_degree = defaultdict(int)  # nodeId -> count

    for node_id in node_ids:
        in_degree[node_id] = in_degree.get(node_id, 0)

    for edge in edges:
        src = edge["source"]
        tgt = edge["target"]
        if src in node_ids and tgt in node_ids:
            adj[src].append(tgt)
            in_degree[tgt] += 1

    return adj, in_degree


def topological_sort(nodes: list[dict], edges: list[dict]):
    """
    Kahn's algorithm (BFS-based topological sort).
    Returns (order, is_dag).
    If is_dag=False the pipeline has a cycle.
    """
    adj, in_degree = build_graph(nodes, edges)
    queue = deque([n["id"] for n in nodes if in_degree[n["id"]] == 0])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in adj[node]:
            in_degree[neighbour] -= 1
            if in_degree[neighbour] == 0:
                queue.append(neighbour)

    is_dag = len(order) == len(nodes)
    return order, is_dag


def build_node_map(nodes: list[dict]):
    return {n["id"]: n for n in nodes}


def resolve_template(template: str, values: dict[str, str]) -> str:
    """Replace {{var}} placeholders with actual values."""
    result = template
    for key, val in values.items():
        result = result.replace("{{" + key + "}}", val)
    return result


def get_connected_value(node_id: str, handle_suffix: str, edges: list[dict],
                        node_outputs: dict[str, str]) -> Optional[str]:
    """Find what is connected to a specific target handle of a node."""
    for edge in edges:
        if edge["target"] == node_id and edge["targetHandle"] == f"{node_id}-{handle_suffix}":
            source_node_id = edge["source"]
            return node_outputs.get(source_node_id)
    return None


# ── Route ────────────────────────────────────────────────────────────────────

@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
async def parse_pipeline(request: PipelineRequest):
    nodes = request.nodes
    edges = request.edges
    api_key = request.api_key

    if not nodes:
        raise HTTPException(status_code=400, detail="Pipeline has no nodes.")

    # 1. Topological sort / DAG check
    execution_order, is_dag = topological_sort(nodes, edges)

    warnings = []
    node_map = build_node_map(nodes)

    # 2. Collect warnings
    input_nodes = [n for n in nodes if n["type"] == "customInput"]
    output_nodes = [n for n in nodes if n["type"] == "customOutput"]
    llm_nodes = [n for n in nodes if n["type"] == "llm"]

    if not input_nodes:
        warnings.append("No Input node found.")
    if not output_nodes:
        warnings.append("No Output node found.")

    # 3. Execute pipeline if it's a DAG and we have an API key
    llm_outputs: dict[str, str] = {}

    if is_dag and api_key and llm_nodes:
        # node_outputs stores the "output value" produced by each node
        node_outputs: dict[str, str] = {}

        for node_id in execution_order:
            node = node_map[node_id]
            node_type = node.get("type")
            data = node.get("data", {})

            if node_type == "customInput":
                # Input nodes produce a placeholder value
                input_name = data.get("inputName", node_id)
                node_outputs[node_id] = f"[Input: {input_name}]"

            elif node_type == "text":
                # Resolve template with available outputs
                template = data.get("text", "")
                # Find connected input value
                connected_val = get_connected_value(node_id, "input", edges, node_outputs)
                all_values = {**{k: v for k, v in node_outputs.items()}}
                # Also make a shorthand: if only one input, map "input" too
                if connected_val:
                    all_values["input"] = connected_val
                resolved = resolve_template(template, all_values)
                node_outputs[node_id] = resolved

            elif node_type == "llm":
                model = data.get("model", "gpt-4o-mini")
                temperature = float(data.get("temperature", 0.7))

                # Get system and prompt from connected edges
                system_prompt = get_connected_value(node_id, "system", edges, node_outputs) or "You are a helpful assistant."
                user_prompt = get_connected_value(node_id, "prompt", edges, node_outputs) or "Hello!"

                try:
                    client = openai.OpenAI(api_key=api_key)
                    messages = [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_prompt},
                    ]
                    response = client.chat.completions.create(
                        model=model,
                        messages=messages,
                        temperature=temperature,
                        max_tokens=512,
                    )
                    reply = response.choices[0].message.content
                    node_outputs[node_id] = reply
                    llm_outputs[node_id] = reply
                except openai.AuthenticationError:
                    raise HTTPException(status_code=401, detail="Invalid OpenAI API key.")
                except openai.RateLimitError:
                    raise HTTPException(status_code=429, detail="OpenAI rate limit exceeded.")
                except Exception as e:
                    raise HTTPException(status_code=500, detail=f"OpenAI error: {str(e)}")

            elif node_type == "customOutput":
                # Output nodes just read their input
                connected_val = get_connected_value(node_id, "value", edges, node_outputs)
                if connected_val:
                    node_outputs[node_id] = connected_val

    elif is_dag and not api_key and llm_nodes:
        warnings.append("LLM nodes found but no API key provided — skipping execution.")

    return {
        "status": "parsed",
        "is_dag": is_dag,
        "num_nodes": len(nodes),
        "num_edges": len(edges),
        "execution_order": execution_order if is_dag else [],
        "llm_outputs": llm_outputs,
        "warnings": warnings,
    }
