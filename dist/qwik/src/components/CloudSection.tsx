import { Fragment, component$, h, useStore } from "@builder.io/qwik";

export const CloudSection = component$((props: any) => {
  const state = useStore<any>({ title: "Infrastructure & Automation" });

  return (
    <section>
      <h2>{state.title}</h2>
      <ul>
        <li>
          Developing{" "}
          <a href="https://github.com/aw042/strata">
            <code>Strata</code>
          </a>
          , a{" "}
          <a href="https://en.wikipedia.org/wiki/Declarative_programming">
            declarative
          </a>
          <a href="https://en.wikipedia.org/wiki/Cloud_computing">cloud</a>
          <a href="https://en.wikipedia.org/wiki/Provisioning_(technology)">
            provisioning
          </a>{" "}
          tool with{" "}
          <a href="https://cluster-api.sigs.k8s.io/clusterctl/commands/move">
            Cluster API pivot
          </a>{" "}
          automation functionality. I've been trying to get{" "}
          <a href="https://gemini.google.com">Google Gemini</a> to code it and I
          am using{" "}
          <a href="https://strictdoc.readthedocs.io/en/stable/stable/docs/strictdoc_01_user_guide.html">
            <code>StrictDoc</code>
          </a>{" "}
          for{" "}
          <a href="https://en.wikipedia.org/wiki/Requirements_management">
            requirements management
          </a>
          . For the web interface, I choose{" "}
          <a href="https://qwik.dev/">
            <code>Qwik</code>
          </a>{" "}
          for its phenomenal{" "}
          <a href="https://developer.chrome.com/docs/lighthouse">
            Google Lighthouse
          </a>{" "}
          scores.
        </li>
        <li>
          <a href="https://cloudflare.com/">
            <code>Cloudflare</code>
          </a>{" "}
          is great for{" "}
          <a href="https://domains.cloudflare.com/">web domain registration</a>,
          DDoS protection, and{" "}
          <a href="https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/">
            tunneling private networks
          </a>
          . This website showcases its free{" "}
          <a href="https://en.wikipedia.org/wiki/Web_hosting_service">
            web hosting
          </a>{" "}
          capability.
        </li>
        <li>
          Building a distributed private cloud with{" "}
          <a href="https://en.wikipedia.org/wiki/Disk_encryption">
            full disk encryption
          </a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Trusted_Computing#Remote_attestation">
            remote attestation
          </a>
          . My tech stack includes{" "}
          <a href="https://kubernetes.io">
            <code>Kubernetes</code>
          </a>
          ,{" "}
          <a href="https://flatcar-linux.org">
            <code>Flatcar Container Linux</code>
          </a>
          ,{" "}
          <a href="https://github.com/latchset/clevis">
            <code>Clevis [TPM & Tang]</code>
          </a>
          , and{" "}
          <a href="https://keylime.dev">
            <code>Keylime</code>
          </a>
          .
        </li>
        <li>
          I currently use two{" "}
          <a href="https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1500pfclcd">
            <code>CyberPower CP1500PFCLCD</code>
          </a>
          <a href="https://en.wikipedia.org/wiki/Uninterruptible_power_supply">
            uninterruptible power supplies
          </a>{" "}
          (UPS) that protect my equipment from{" "}
          <a href="https://en.wikipedia.org/wiki/Voltage_spike">power surges</a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Brownout_(electricity)">
            brownouts
          </a>
          .
        </li>
        <li>
          I've been looking into{" "}
          <a href="https://ceph.io">
            <code>Ceph</code>
          </a>{" "}
          (
          <a href="https://rook.io/">
            <code>Rook</code>
          </a>
          ) for its{" "}
          <a href="https://docs.ceph.com/en/quincy/radosgw/multisite/">
            multi-site
          </a>
          , geographically{" "}
          <a href="https://en.wikipedia.org/wiki/Redundancy_(engineering)">
            redundant
          </a>
          ,{" "}
          <a href="https://en.wikipedia.org/wiki/High_availability">
            high availablility (HA)
          </a>{" "}
          capabilities.
        </li>
        <li>
          Architecting CI/CD pipelines capable of monorepo scale using tools
          like{" "}
          <a href="https://nixos.org">
            <code>Nix</code>
          </a>
          ,{" "}
          <a href="https://bazel.build">
            <code>Bazel</code>
          </a>
          , and{" "}
          <a href="https://argoproj.github.io/">
            <code>Argo</code>
          </a>
          .
        </li>
        <li>
          Creating containers with minimal attack surfaces using{" "}
          <a href="https://podman.io/">
            <code>Podman</code>
          </a>
          ,{" "}
          <a href="https://github.com/canonical/rockcraft">
            <code>Canonical Rockcraft</code>
          </a>
          , and{" "}
          <a href="https://trivy.dev">
            <code>Trivy</code>
          </a>
          .
        </li>
        <li>
          Securing my cloud with{" "}
          <a href="https://wazuh.com">
            <code>Wazuh SIEM/XDR</code>
          </a>
          ,{" "}
          <a href="https://suricata.io">
            <code>Suricata</code>
          </a>
          , and{" "}
          <a href="https://clamav.net">
            <code>ClamAV</code>
          </a>
          .
        </li>
      </ul>
    </section>
  );
});

export default CloudSection;
