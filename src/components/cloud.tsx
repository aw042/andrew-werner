import { component$ } from '@builder.io/qwik';

export const CloudSection = component$(() => {
  return (
    <section>
      <h2>Infrastructure & Automation</h2>
      <ul>
        <li>
          Developing <a href="https://github.com/aw042/strata"><code>Strata</code></a>, a <a href="https://en.wikipedia.org/wiki/Declarative_programming">declarative</a> <a href="https://en.wikipedia.org/wiki/Cloud_computing">cloud</a> <a href="https://en.wikipedia.org/wiki/Provisioning_(technology)">provisioning</a> tool with <a href="https://cluster-api.sigs.k8s.io/clusterctl/commands/move">Cluster API pivot</a> automation functionality. Inspired by the question, "what if a <a href="https://en.wikipedia.org/wiki/Computer_worm">computer worm</a> could provision a cloud?" I've been trying to get <a href="https://gemini.google.com">Google Gemini</a> to code it and I'm using <a href="https://strictdoc.readthedocs.io/en/stable/stable/docs/strictdoc_01_user_guide.html"><code>StrictDoc</code></a> for <a href="https://en.wikipedia.org/wiki/Requirements_management">requirements management</a> and <a href="https://github.com/volcengine/OpenViking"><code>OpenViking</code></a> for organizing <a href="https://en.wikipedia.org/wiki/Context_window">context</a>.
        </li>
        
        <li>
          <a href="https://cloudflare.com/"><code>Cloudflare</code></a> is great for <a href="https://domains.cloudflare.com/">web domain registration</a>, <a href="https://en.wikipedia.org/wiki/Denial-of-service_attack">denial of service attack</a> protection, and <a href="https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/">tunneling private networks to the public</a>. This website showcases its free <a href="https://en.wikipedia.org/wiki/Web_hosting_service">web hosting</a> capability.
        </li>
        
        <li>
          Building a distributed private cloud with <a href="https://en.wikipedia.org/wiki/Disk_encryption">full disk encryption</a> and <a href="https://en.wikipedia.org/wiki/Trusted_Computing#Remote_attestation">remote attestation</a> to protect from <a href="https://www.usenix.org/conference/woot25/presentation/lee">BootKit</a> malware (using <a href="https://kubernetes.io"><code>Kubernetes</code></a>, <a href="https://flatcar-linux.org"><code>Flatcar Container Linux</code></a>, <a href="https://github.com/latchset/clevis"><code>Clevis [TPM & Tang]</code></a>, and <a href="https://keylime.dev"><code>Keylime</code></a>). I am interested in using hardware security modules (HSMs) and <a href="https://en.wikipedia.org/wiki/PKCS_11"><code>PKCS#11</code></a> to wrap data encryption keys (DEKs) with key encryption keys (KEKs) and store them in a remote key management system (KMIP).
        </li>
        
        <li>
          I've thought about using <a href="https://github.com/sustainable-computing-io/kepler"><code>Kepler</code></a> and <a href="https://sonoff.tech/en-us/products/sonoff-s31-s31-lite-compact-design-smart-plug-with-energy-monitoring-us-type"><code>Sonoff S31</code></a> smart plugs with <a href="https://tasmota.github.io/docs/">Tasmota</a> firmware to monitor energy consumption. I currently use two <a href="https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1500pfclcd"><code>CyberPower CP1500PFCLCD</code></a> <a href="https://en.wikipedia.org/wiki/Uninterruptible_power_supply">uninterruptible power supplies</a> (UPS) that can be programmed with <a href="https://networkupstools.org/"><code>Network UPS Tools</code></a>.
        </li>

        <li>
          I like <a href="https://en.wikipedia.org/wiki/SONiC_(operating_system)"><code>SONiC</code></a> for <a href="https://en.wikipedia.org/wiki/Network_switch">switches</a> and <a href="https://vyos.io/"><code>VyOS</code></a> for <a href="https://en.wikipedia.org/wiki/Router_(computing)">routers</a>, which sews together underlying FOSS tools such as <a href="https://en.wikipedia.org/wiki/FRRouting"><code>FRR</code></a>, <a href="https://en.wikipedia.org/wiki/Vector_Packet_Processing"><code>VPP</code></a>, <a href="https://en.wikipedia.org/wiki/StrongSwan"><code>strongSwan</code></a>, and <a href="https://en.wikipedia.org/wiki/HAProxy"><code>HAProxy</code></a>.
        </li>
        
        <li>
          I've been looking into <a href="https://ceph.io"><code>Ceph</code></a> (<a href="https://rook.io/"><code>Rook</code></a>) for its <a href="https://docs.ceph.com/en/quincy/radosgw/multisite/">multi-site</a>, geographically <a href="https://en.wikipedia.org/wiki/Redundancy_(engineering)">redundant</a>, <a href="https://en.wikipedia.org/wiki/High_availability">high availablility (HA)</a> capabilities.
        </li>
        
        <li>
          Planning a monolithic repository for applications using <a href="https://git-scm.org"><code>Git</code></a> with extensions like <a href="https://git-scm.com/docs/scalar"><code>Scalar</code></a> and <a href="https://git-lfs.com/"><code>Large File Storage (LFS)</code></a>. For hosting, I like <a href="https://forgejo.org"><code>Forgejo</code></a> and <a href="https://codeberg.org/"><code>Codeberg</code></a>, while <a href="https://opengrep.dev"><code>Opengrep</code></a> is my tool of choice for code analysis.
        </li>
        
        <li>
          Architecting CI/CD pipelines capable of monorepo scale using tools like <a href="https://nixos.org"><code>Nix</code></a>, <a href="https://bazel.build"><code>Bazel</code></a>, and <a href="https://argoproj.github.io/"><code>Argo</code></a>.
        </li>
        
        <li>
          Creating containers with minimal attack surfaces using <a href="https://podman.io/"><code>Podman</code></a>, <a href="https://github.com/canonical/rockcraft"><code>Canonical Rockcraft</code></a>, <a href="https://trivy.dev"><code>Trivy</code></a>, <a href="https://docs.sigstore.dev/quickstart/quickstart-cosign/"><code>Sigstore Cosign</code></a>, and <a href="https://artifacthub.io/"><code>Artifact Hub</code></a>.
        </li>
        
        <li>
          Securing my cloud with <a href="https://wazuh.com"><code>Wazuh SIEM/XDR</code></a>, <a href="https://suricata.io"><code>Suricata</code></a>, and <a href="https://clamav.net"><code>ClamAV</code></a>. I study <a href="https://tetragon.io"><code>Tetragon</code></a> policies for ring 0/kernel security. For physical security, I use a micro-cut shredder, the <a href="https://www.protondata.com/product/proton-1100-degaussing-wand/"><code>Proton 1100 degaussing wand</code></a>, and <a href="https://github.com/PartialVolume/shredos.x86_64"><code>ShredOS</code></a> for secure wiping.
        </li>
        
        <li>
          I'm amazed at what consumer hardware is capable of. <a href="https://ebay.com">eBay</a> is a great resource for affordable enterprise hardware. Smart people flourish despite <a href="https://en.wikipedia.org/wiki/Resource_management">resource constraints</a>.
        </li>
      </ul>
    </section>
  );
});
