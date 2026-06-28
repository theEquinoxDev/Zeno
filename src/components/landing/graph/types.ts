export interface GraphNode {
  id: string;
  name: string;
  type: "route" | "service" | "config" | "db";
  x: number;
  y: number;
  info: string;
  code: string;
  fixedCode: string;
}

export interface GraphConnection {
  from: string;
  to: string;
}
