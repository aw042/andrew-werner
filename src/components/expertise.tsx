import { component$ } from '@builder.io/qwik';

export const ExpertiseSection = component$(() => {
  return (
    <section>
      <h2>Technical Expertise</h2>
      <p>
        I am proficient with a wide range of operating systems, including <a href="https://ubuntu.com/"><code>Ubuntu</code></a>, <a href="https://www.debian.org/"><code>Debian</code></a>, <a href="https://archlinux.org/"><code>Arch Linux</code></a>, and <a href="https://www.flatcar.org/"><code>Flatcar Container Linux</code></a>. For hardware-level security, I rely on <a href="https://trustedcomputinggroup.org/work-groups/trusted-platform-module/"><code>TPM2.0</code></a> and follow developments in <a href="https://opentitan.org/"><code>OpenTitan</code></a>, <a href="https://riscv.org/"><code>RISC-V</code></a> Silicon Root of Trust chips, and the <a href="https://cheri-alliance.org/"><code>CHERI Alliance</code></a> for confidential computing.
      </p>
      
      <p>
        My data management skills include <a href="https://en.wikipedia.org/wiki/SQL"><code>SQL</code></a> and <a href="https://www.postgresql.org/"><code>Postgres</code></a>. In the realm of orchestration, I prefer <a href="https://kubernetes.io/"><code>Kubernetes</code></a>, specifically <a href="https://k0sproject.io/"><code>k0s</code></a> over <a href="https://kubernetes.io/docs/reference/setup-tools/kubeadm/"><code>kubeadm</code></a>. I also prefer <a href="https://metal3.io/"><code>Metal3</code></a> over <a href="https://tinkerbell.org/"><code>Tinkerbell</code></a> for Cluster API, <a href="https://cri-o.io/"><code>CRI-O</code></a> over <a href="https://containerd.io/"><code>containerd</code></a>, and <a href="https://github.com/containers/crun"><code>crun</code></a> over <a href="https://github.com/opencontainers/runc"><code>runc</code></a>. For container management, I choose <a href="https://podman.io/"><code>Podman</code></a> over <a href="https://www.docker.com/"><code>Docker</code></a>, and I prefer <a href="https://canonical.com/rockcraft"><code>Canonical Rockcraft</code></a> or <a href="https://www.redhat.com/en/technologies/linux-platforms/enterprise-linux/universal-base-image"><code>Red Hat UBI</code></a>.
      </p>

      <p>
        I am an advocate for <a href="https://katacontainers.io/"><code>Kata Containers</code></a>, <a href="https://confidentialcontainers.org/"><code>CoCo confidential containers</code></a>, <a href="https://cilium.io/"><code>Cilium/Hubble/Tetragon</code></a>, <a href="https://trivy.dev/"><code>Trivy</code></a>, <a href="https://notaryproject.dev/"><code>Notary</code></a>, <a href="https://goharbor.io/"><code>Harbor</code></a>, <a href="https://wiki.openstack.org/wiki/Barbican"><code>OpenStack Barbican</code></a>, <a href="https://www.keycloak.org/"><code>KeyCloak</code></a>, <a href="https://www.ejbca.org/"><code>EJBCA</code></a>, and <a href="https://kubevirt.io/"><code>KubeVirt</code></a>. For networking, I utilize <a href="https://en.wikipedia.org/wiki/Zero_trust_architecture">Zero Trust</a> architectures, <a href="https://www.wireguard.com/"><code>Wireguard</code></a>, and <a href="https://netbird.io"><code>NetBird</code></a>.
      </p>
      
      <p>I continuously explore and evaluate various technologies, including:</p>
      <ul>
        <li><strong>Security & Compliance:</strong> <a href="https://intuitem.com/ciso-assistant/"><code>CISO Assistant</code></a>, <a href="https://prowler.com/"><code>Prowler</code></a>, <a href="https://verifywise.ai/"><code>VerifyWise</code></a>, and <a href="https://www.kubewarden.io/"><code>Kubewarden</code></a>.</li>
        <li><strong>AI & Machine Learning:</strong> <a href="https://pytorch.org/"><code>PyTorch</code></a>, <a href="https://www.ibm.com/think/topics/continual-learning">continual ML</a>, <a href="https://www.marl-book.com/">multi-agent reinforcement learning</a>, <a href="https://github.com/openai/triton"><code>OpenAI Triton</code></a>, <a href="https://www.ray.io/"><code>Ray.io</code></a>, and <a href="https://mlflow.org/"><code>MLflow</code></a>.</li>
        <li><strong>Databases & Storage:</strong> <a href="https://www.ferretdb.io/"><code>FerretDB</code></a>, <a href="https://valkey.io/"><code>Valkey</code></a>, <a href="https://www.nebula-graph.io/"><code>NebulaGraph</code></a>, <a href="https://milvus.io/"><code>Milvus</code></a>, <a href="https://cassandra.apache.org/"><code>Apache Cassandra</code></a>, and <a href="https://hudi.apache.org/"><code>Hudi</code></a>.</li>
        <li><strong>Data Streaming & Processing:</strong> <a href="https://kafka.apache.org/"><code>Kafka</code></a>, <a href="https://flink.apache.org/"><code>Flink</code></a>, <a href="https://spark.apache.org/"><code>Spark</code></a>, <a href="https://airflow.apache.org/"><code>Airflow</code></a>, and <a href="https://prestodb.io/"><code>Presto</code></a>.</li>
        <li><strong>Observability & Analytics:</strong> <a href="https://prometheus.io/"><code>Prometheus/Thanos</code></a>, <a href="https://grafana.com/"><code>Grafana</code></a>, <a href="https://opentelemetry.io/"><code>OpenTelemetry</code></a>, and <a href="https://superset.apache.org/"><code>Superset</code></a>.</li>
        <li><strong>Specialized Systems:</strong> <a href="https://genode.org/"><code>Genode</code></a>, <a href="https://sel4.systems/"><code>seL4</code></a>, <a href="https://velero.io/"><code>Velero</code></a>, <a href="https://www.hyperledger.org/use/fabric"><code>Hyperledger Fabric</code></a>, and <a href="https://hyperledger-fabric.readthedocs.io/en/latest/chaincode.html"><code>Chaincode</code></a>.</li>
      </ul>
    </section>
  );
});
