import { execFileSync } from "node:child_process";
// Do not expose the development database and local keys to the LAN.
const name = "esitai-local";
const option = "com.docker.network.bridge.host_binding_ipv4";
const docker = (...args) =>
  execFileSync("docker", args, { encoding: "utf8" }).trim();
if (
  !docker("network", "ls", "--format", "{{.Name}}").split("\n").includes(name)
)
  docker(
    "network",
    "create",
    "--driver",
    "bridge",
    "--opt",
    option + "=127.0.0.1",
    name,
  );
const [network] = JSON.parse(docker("network", "inspect", name));
if (network.Options[option] !== "127.0.0.1")
  throw Error("Yerel ağ adresi uygun değil.");
execFileSync(
  "supabase",
  [
    "start",
    "--network-id",
    network.Id,
    "-x",
    "realtime,storage-api,imgproxy,mailpit,postgres-meta,studio,edge-runtime,logflare,vector,supavisor",
  ],
  { stdio: ["ignore", "ignore", "inherit"] },
);
for (const service of ["db", "kong"]) {
  const ports = docker("port", "supabase_" + service + "_biltag-hackathon");
  if (ports.includes("0.0.0.0:") || ports.includes("[::]:")) {
    console.warn(
      "Dikkat: Docker yerel ağ tercihine rağmen tüm arayüzleri dinliyor. Yalnızca güvenilen ağda örnek veri kullanın.\n" +
        ports,
    );
  }
}
