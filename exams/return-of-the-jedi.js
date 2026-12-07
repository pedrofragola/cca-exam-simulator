// Return of the Jedi: original questions written for this project, organized by the
// domains and weights of the Isovalent CCA Study Guide (https://github.com/isovalent/CCA-Study-Guide).
// See CONTRIBUTING.md for the format.
CCA.addExam({
  "id": "return-of-the-jedi",
  "title": "Return of the Jedi",
  "description": "The final test: 60 original questions, weighted by domain like the real exam.",
  "icon": "icons/return-of-the-jedi.svg",
  "source": {
    "name": "Original questions, following the Isovalent CCA Study Guide topics",
    "url": "https://github.com/isovalent/CCA-Study-Guide"
  },
  "questions": [
    {
      "section": "Architecture",
      "question": "Which Cilium component runs on every node and programs the eBPF datapath, enforces network policy, and manages the endpoints on that node?",
      "options": [
        "Hubble Relay",
        "The Cilium CNI plugin binary on its own",
        "The Cilium operator, deployed as a Deployment",
        "The Cilium agent, deployed as a DaemonSet"
      ],
      "answer": "D",
      "explanation": "The agent (the `cilium` DaemonSet) runs on each node, watches the Kubernetes API, and loads and updates the eBPF programs and maps that implement networking, load balancing and policy. https://docs.cilium.io/en/stable/overview/component-overview/"
    },
    {
      "section": "Architecture",
      "question": "The Cilium operator is unavailable for 10 minutes. What is the most likely impact on a running cluster?",
      "options": [
        "All pod-to-pod traffic stops until the operator returns",
        "Network policies stop being enforced on every node",
        "Existing traffic and policy enforcement keep working; cluster-wide tasks such as allocating pod CIDRs to new nodes or garbage-collecting identities are delayed",
        "Every Cilium agent restarts and resets its eBPF maps"
      ],
      "answer": "C",
      "explanation": "The operator is not in the critical path for forwarding or policy decisions. It handles cluster-wide housekeeping, so an outage only delays those tasks. https://docs.cilium.io/en/stable/overview/component-overview/"
    },
    {
      "section": "Architecture",
      "question": "Which component does the kubelet's container runtime call when a pod is created, so that Cilium can set up the pod's network interface?",
      "options": [
        "The Cilium operator",
        "The clustermesh-apiserver",
        "The Cilium CNI plugin",
        "Hubble Relay"
      ],
      "answer": "C",
      "explanation": "Kubernetes delegates pod networking to a CNI plugin. The Cilium CNI plugin is invoked by the runtime and asks the local agent to create the endpoint and its interface. https://docs.cilium.io/en/stable/overview/component-overview/"
    },
    {
      "section": "Architecture",
      "question": "What is the default IPAM mode when Cilium is installed with the Helm chart or `cilium install`?",
      "options": [
        "ENI mode",
        "Multi-pool",
        "Cluster scope (cluster-pool), where the operator assigns per-node pod CIDRs from a cluster-wide pool",
        "Kubernetes host scope, using each node's spec.podCIDR"
      ],
      "answer": "C",
      "explanation": "The default `ipam.mode` is `cluster-pool`. The operator carves per-node PodCIDRs out of `clusterPoolIPv4PodCIDRList` (10.0.0.0/8 with /24 per node by default). https://docs.cilium.io/en/stable/network/concepts/ipam/cluster-pool/"
    },
    {
      "section": "Architecture",
      "question": "Your cluster's kube-controller-manager already allocates a PodCIDR to every node (`--allocate-node-cidrs`). Which Cilium IPAM mode uses those existing per-node ranges?",
      "options": [
        "Cluster scope (`cluster-pool`)",
        "Multi-pool",
        "CRD-backed",
        "Kubernetes host scope (`ipam.mode=kubernetes`)"
      ],
      "answer": "D",
      "explanation": "In Kubernetes host-scope mode the agent reads `spec.podCIDR` from its Node object and allocates pod IPs from it. https://docs.cilium.io/en/stable/network/concepts/ipam/kubernetes/"
    },
    {
      "section": "Architecture",
      "question": "By default, how does Cilium carry pod-to-pod traffic between nodes?",
      "options": [
        "Encapsulation (tunnel mode) using VXLAN",
        "Native routing with no encapsulation",
        "IPsec tunnels between every pair of nodes",
        "GRE tunnels"
      ],
      "answer": "A",
      "explanation": "The default `routingMode` is tunnel with `tunnelProtocol: vxlan`, which only needs IP connectivity between nodes. Geneve is the other supported tunnel protocol. https://docs.cilium.io/en/stable/network/concepts/routing/"
    },
    {
      "section": "Architecture",
      "question": "You switch Cilium to native routing (`routingMode=native`). What must now be true of the underlying network?",
      "options": [
        "Every node needs a public IP address",
        "It must be able to route pod IPs, for example through cloud routes, BGP, or `autoDirectNodeRoutes` on a shared L2 segment",
        "UDP port 8472 must be open between nodes",
        "Nothing changes; native routing works on any network"
      ],
      "answer": "B",
      "explanation": "Without encapsulation, packets leave the node with pod IPs as source and destination, so the network (or Cilium's `autoDirectNodeRoutes` when nodes share an L2 network) must know how to reach each node's pod CIDR. https://docs.cilium.io/en/stable/network/concepts/routing/#native-routing"
    },
    {
      "section": "Architecture",
      "question": "Which UDP port must be open between nodes for Cilium's default VXLAN tunnel?",
      "options": [
        "6081",
        "4789",
        "51871",
        "8472"
      ],
      "answer": "D",
      "explanation": "Cilium uses the Linux kernel's VXLAN default port 8472/UDP. 6081/UDP is Geneve and 51871/UDP is Cilium's WireGuard port. https://docs.cilium.io/en/stable/operations/system_requirements/#firewall-rules"
    },
    {
      "section": "Architecture",
      "question": "In Cilium terminology, what is an endpoint?",
      "options": [
        "A Kubernetes Service and its ClusterIP",
        "A rule inside a CiliumNetworkPolicy",
        "A group of containers that share an IP address, which in Kubernetes is usually a pod",
        "A node that runs the Cilium agent"
      ],
      "answer": "C",
      "explanation": "Cilium makes application containers available on the network by assigning them IP addresses. Containers that share an address, like the containers in a pod, form one endpoint. https://docs.cilium.io/en/stable/gettingstarted/terminology/#endpoint"
    },
    {
      "section": "Architecture",
      "question": "Where does Cilium store security identities by default, without an external etcd?",
      "options": [
        "In CiliumIdentity custom resources in the Kubernetes API (`identityAllocationMode: crd`)",
        "In the kube-proxy iptables rules",
        "In a ConfigMap named cilium-identities",
        "Only in each agent's memory, with no sharing"
      ],
      "answer": "A",
      "explanation": "The default identity allocation mode is `crd`. An external kvstore (etcd) is optional and used mainly at large scale. https://docs.cilium.io/en/stable/overview/component-overview/#data-store"
    },
    {
      "section": "Architecture",
      "question": "What does enabling Cilium's kube-proxy replacement do?",
      "options": [
        "It turns off Kubernetes Services",
        "It moves service load balancing into Envoy sidecars",
        "Cilium implements ClusterIP, NodePort and LoadBalancer services with eBPF, so kube-proxy and its iptables rules are not needed",
        "It replaces CoreDNS with a Cilium DNS server"
      ],
      "answer": "C",
      "explanation": "With `kubeProxyReplacement=true`, service translation happens in eBPF at the socket and tc layers, avoiding long iptables chains. https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/"
    },
    {
      "section": "Architecture",
      "question": "Which component does Cilium use to enforce Layer 7 rules such as \"allow only HTTP GET /api\"?",
      "options": [
        "The Cilium operator",
        "An Envoy proxy that Cilium manages on each node",
        "Hubble Relay",
        "kube-proxy"
      ],
      "answer": "B",
      "explanation": "L3/L4 enforcement happens in eBPF. When a policy has L7 rules, Cilium redirects the matching traffic to its node-local Envoy proxy, which parses the protocol and applies the rules. https://docs.cilium.io/en/stable/security/network/proxy/envoy/"
    },
    {
      "section": "Network Policy",
      "question": "How does Cilium identify workloads when it enforces network policy?",
      "options": [
        "By the node the pod runs on",
        "By each pod's IP address",
        "By the container image digest",
        "By a numeric security identity derived from the pod's labels, so pods with the same labels share one identity"
      ],
      "answer": "D",
      "explanation": "Identity is based on labels, not IPs. When pods are rescheduled and get new IPs, their identity and the policies that apply to them stay the same. https://docs.cilium.io/en/stable/security/network/identity/"
    },
    {
      "section": "Network Policy",
      "question": "Which reserved identity does Cilium give to traffic from outside the cluster?",
      "options": [
        "`reserved:health`",
        "`reserved:remote-node`",
        "`reserved:world`",
        "`reserved:host`"
      ],
      "answer": "C",
      "explanation": "Endpoints that Cilium does not manage, and that are outside the cluster, get the `world` identity. Policies can refer to it with the `world` entity. https://docs.cilium.io/en/stable/security/network/identity/#special-identities"
    },
    {
      "section": "Network Policy",
      "question": "Cilium is running with the default policy enforcement mode. A pod has no policy selecting it. What traffic is allowed to and from that pod?",
      "options": [
        "No traffic; everything is denied until a policy allows it",
        "Only traffic inside the pod's namespace",
        "All traffic; default deny starts only when a policy selects the pod in that direction",
        "Only DNS traffic"
      ],
      "answer": "C",
      "explanation": "In `default` mode, endpoints are unrestricted until a rule selects them. Once an ingress (or egress) rule selects an endpoint, traffic in that direction is denied unless allowed. The `always` mode denies by default even with no policy. https://docs.cilium.io/en/stable/security/policy/intro/#policy-enforcement-modes"
    },
    {
      "section": "Network Policy",
      "question": "What does this policy do?\n```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: db-policy\n  namespace: shop\nspec:\n  endpointSelector:\n    matchLabels:\n      app: db\n  ingress:\n  - fromEndpoints:\n    - matchLabels:\n        app: api\n    toPorts:\n    - ports:\n      - port: \"5432\"\n        protocol: TCP\n```",
      "options": [
        "app=api pods can only send traffic to TCP 5432",
        "Pods labeled app=db in shop accept ingress only from app=api pods in shop on TCP 5432; their egress is not affected",
        "All pods in shop can reach app=db on any port",
        "app=db pods can only send traffic to app=api pods"
      ],
      "answer": "B",
      "explanation": "`endpointSelector` picks the pods the policy applies to (app=db). The ingress rule allows only app=api, only on TCP 5432, and other ingress to db is denied. With no egress section, egress is unchanged. In a namespaced policy, `fromEndpoints` matches pods in the same namespace unless a namespace label is given. https://docs.cilium.io/en/stable/security/policy/language/"
    },
    {
      "section": "Network Policy",
      "question": "Which capability does CiliumNetworkPolicy have that a standard Kubernetes NetworkPolicy does not?",
      "options": [
        "Layer 7 rules, for example allowing only certain HTTP methods and paths",
        "Allowing ingress on a specific TCP port",
        "Restricting traffic per namespace",
        "Selecting pods by label"
      ],
      "answer": "A",
      "explanation": "Kubernetes NetworkPolicy covers L3/L4 only. CiliumNetworkPolicy adds L7 rules (HTTP, Kafka, DNS), entities, FQDN rules and explicit deny rules. Cilium enforces both kinds. https://docs.cilium.io/en/stable/security/policy/language/#layer-7-examples"
    },
    {
      "section": "Network Policy",
      "question": "An L7 policy allows only `GET /public.*` to a service. A client sends `POST /public/upload`. What happens?",
      "options": [
        "The request is allowed because the path matches",
        "The request is rejected by the proxy with an HTTP 403 response",
        "The request is redirected to /public",
        "The TCP connection is silently dropped at L3"
      ],
      "answer": "B",
      "explanation": "L7 rules are enforced by Envoy. Requests that don't match any allowed rule get `403 Access denied`, while the TCP connection itself was allowed. https://docs.cilium.io/en/stable/gettingstarted/demo/"
    },
    {
      "section": "Network Policy",
      "question": "You need to let pods reach `api.github.com`, whose IPs change often. Which policy feature fits?",
      "options": [
        "An `ingressDeny` rule for all other domains",
        "A `toCIDR` rule with today's GitHub IP addresses",
        "A `toFQDNs` egress rule, together with a DNS rule that lets Cilium's DNS proxy see the lookups",
        "A `toEntities: [cluster]` rule"
      ],
      "answer": "C",
      "explanation": "`toFQDNs` (matchName or matchPattern) allows traffic to the IPs that a name resolves to. Cilium learns those IPs through its DNS proxy, so the policy must also allow DNS to kube-dns with an L7 `dns` rule. https://docs.cilium.io/en/stable/security/policy/language/#dns-based"
    },
    {
      "section": "Network Policy",
      "question": "A CiliumNetworkPolicy allows ingress from app=frontend, and another policy has an `ingressDeny` rule for the same traffic. What is the result?",
      "options": [
        "The traffic is denied, because deny rules take precedence over allow rules",
        "Both policies are rejected as conflicting",
        "The traffic is allowed, because allow rules win",
        "The policy created last wins"
      ],
      "answer": "A",
      "explanation": "Deny policies are evaluated with higher precedence: if any deny rule matches, the traffic is dropped even when an allow rule also matches. https://docs.cilium.io/en/stable/security/policy/language/#deny-policies"
    },
    {
      "section": "Network Policy",
      "question": "What is the difference between a CiliumNetworkPolicy and a CiliumClusterwideNetworkPolicy?",
      "options": [
        "A CiliumNetworkPolicy is namespaced; a CiliumClusterwideNetworkPolicy is cluster-scoped and can select pods in any namespace, and nodes",
        "A CiliumNetworkPolicy only supports egress rules",
        "A CiliumClusterwideNetworkPolicy only supports L7 rules",
        "They are identical; the names are aliases"
      ],
      "answer": "A",
      "explanation": "Both use the same rule language. The cluster-wide variant has no namespace, so it fits global rules such as default-deny or host policies with `nodeSelector`. https://docs.cilium.io/en/stable/network/kubernetes/policy/#ciliumclusterwidenetworkpolicy"
    },
    {
      "section": "Network Policy",
      "question": "Before switching a namespace to default-deny, you want to see which flows a new policy would block, without blocking them. What should you use?",
      "options": [
        "Set the policy's toPorts to an empty list",
        "Policy audit mode, which allows the traffic but reports what would have been dropped as AUDITED in Hubble",
        "Delete kube-proxy so policy is skipped",
        "The `never` enforcement mode"
      ],
      "answer": "B",
      "explanation": "With policy audit mode, Cilium evaluates policy but allows the traffic and records what it would have denied, so you can refine rules safely. https://docs.cilium.io/en/stable/security/policy-creation/#enable-policy-audit-mode-entire-daemon"
    },
    {
      "section": "Network Policy",
      "question": "In a CiliumNetworkPolicy in namespace backend, how do you allow ingress from all pods in namespace frontend?",
      "options": [
        "Set `metadata.namespace: frontend`",
        "Add `fromNamespaces: [frontend]`",
        "Add a `fromEndpoints` selector matching the label `k8s:io.kubernetes.pod.namespace: frontend`",
        "Add `fromEntities: [frontend]`"
      ],
      "answer": "C",
      "explanation": "Cilium adds the pod's namespace as a label to every endpoint, so cross-namespace rules match on `io.kubernetes.pod.namespace`. There is no `fromNamespaces` field. https://docs.cilium.io/en/stable/security/policy/kubernetes/#namespaces"
    },
    {
      "section": "Service Mesh",
      "question": "What is the main advantage of Cilium's sidecarless service mesh over a sidecar-based mesh?",
      "options": [
        "Each pod gets two sidecars for redundancy",
        "It only works with HTTP/1.1",
        "It requires rewriting applications to use a mesh SDK",
        "No proxy container is injected into each pod; eBPF and a per-node Envoy handle the traffic, which reduces resource use and avoids pod restarts for injection"
      ],
      "answer": "D",
      "explanation": "Cilium handles L3/L4 in eBPF and sends only traffic that needs L7 processing to a shared Envoy per node, instead of running a proxy in every pod. https://isovalent.com/blog/post/cilium-service-mesh/"
    },
    {
      "section": "Service Mesh",
      "question": "Which is a benefit of Gateway API compared with the Ingress resource?",
      "options": [
        "Ingress supports more protocols than Gateway API",
        "Gateway API only supports TLS passthrough",
        "Gateway API requires a sidecar in every pod",
        "Role-oriented resources (GatewayClass, Gateway, HTTPRoute) and built-in features such as header matching and weighted traffic splitting, without vendor annotations"
      ],
      "answer": "D",
      "explanation": "Gateway API splits responsibilities between infrastructure providers, cluster operators and application developers, and standardizes features that Ingress left to controller-specific annotations. https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/gateway-api/"
    },
    {
      "section": "Service Mesh",
      "question": "In Gateway API, which resource does an application team create to send `/api` traffic from a Gateway to their Service?",
      "options": [
        "A CiliumLoadBalancerIPPool",
        "A GatewayClass",
        "A CiliumNetworkPolicy",
        "An HTTPRoute that references the Gateway in `parentRefs` and the Service in `backendRefs`"
      ],
      "answer": "D",
      "explanation": "Routes attach to Gateways through `parentRefs`. The rule's `matches` and `backendRefs` decide where traffic goes. https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/http/"
    },
    {
      "section": "Service Mesh",
      "question": "How do you send 90% of traffic to `app-v1` and 10% to `app-v2` with Cilium's Gateway API support?",
      "options": [
        "Add the annotation `cilium.io/split: 90-10` to the Service",
        "List both Services in the HTTPRoute's `backendRefs` with `weight: 90` and `weight: 10`",
        "Create two Gateways and use DNS round robin",
        "Scale app-v1 to 9 replicas and app-v2 to 1"
      ],
      "answer": "B",
      "explanation": "Weighted `backendRefs` are part of the Gateway API spec and are implemented by Cilium's Envoy-based gateway. https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/splitting/"
    },
    {
      "section": "Service Mesh",
      "question": "You enabled Cilium's Ingress controller. Which `ingressClassName` should an Ingress resource use so that Cilium serves it?",
      "options": [
        "`envoy`",
        "`hubble`",
        "`nginx`",
        "`cilium`"
      ],
      "answer": "D",
      "explanation": "With `ingressController.enabled=true`, Cilium registers the IngressClass `cilium`. https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
    },
    {
      "section": "Service Mesh",
      "question": "Which two technologies does Cilium support for transparent encryption of pod-to-pod traffic between nodes?",
      "options": [
        "IPsec and WireGuard",
        "WireGuard and mTLS sidecars",
        "TLS and SSH",
        "OpenVPN and IPsec"
      ],
      "answer": "A",
      "explanation": "Transparent encryption is enabled with `encryption.type=ipsec` or `encryption.type=wireguard` and needs no application changes. https://docs.cilium.io/en/stable/security/network/encryption/"
    },
    {
      "section": "Service Mesh",
      "question": "Which transparent encryption option requires you to create the key as a Kubernetes Secret and rotate it yourself?",
      "options": [
        "WireGuard",
        "Neither; keys are never used",
        "Both, equally",
        "IPsec"
      ],
      "answer": "D",
      "explanation": "IPsec needs a pre-shared key in the `cilium-ipsec-keys` Secret, which you rotate manually. With WireGuard, each agent generates its own key pair and Cilium distributes the public keys automatically. https://docs.cilium.io/en/stable/security/network/encryption-ipsec/"
    },
    {
      "section": "Service Mesh",
      "question": "With WireGuard transparent encryption, how are public keys shared between nodes?",
      "options": [
        "An administrator copies the keys into a ConfigMap",
        "All nodes use one shared key from Helm values",
        "Each agent generates a key pair and publishes its public key on its CiliumNode resource, where other agents read it",
        "Keys are fetched from a public keyserver"
      ],
      "answer": "C",
      "explanation": "WireGuard key management is automatic: the private key never leaves the node, and the public key is announced through the CiliumNode object. https://docs.cilium.io/en/stable/security/network/encryption-wireguard/"
    },
    {
      "section": "Service Mesh",
      "question": "Which field in a CiliumNetworkPolicy rule requires mutual authentication between the two workloads before traffic is allowed?",
      "options": [
        "`encryption: wireguard`",
        "`mtls: strict`",
        "`authentication: mode: \"required\"`",
        "`tls: enabled: true`"
      ],
      "answer": "C",
      "explanation": "Cilium's mutual authentication uses SPIFFE identities, with SPIRE as the identity provider. A rule with `authentication.mode: required` only allows traffic once both sides are authenticated. https://docs.cilium.io/en/stable/network/servicemesh/mutual-authentication/mutual-authentication/"
    },
    {
      "section": "Service Mesh",
      "question": "Which identity framework does Cilium's mutual authentication feature use?",
      "options": [
        "LDAP",
        "SPIFFE, with SPIRE as the default implementation",
        "OAuth 2.0",
        "Kerberos"
      ],
      "answer": "B",
      "explanation": "Each workload gets a SPIFFE ID based on its Cilium identity. SPIRE issues the certificates used for the authentication handshake. https://docs.cilium.io/en/stable/network/servicemesh/mutual-authentication/mutual-authentication/"
    },
    {
      "section": "Installation and Configuration",
      "question": "After `cilium install`, which command waits until Cilium is ready and shows the health of its components?",
      "options": [
        "`kubectl get cilium`",
        "`cilium health`",
        "`cilium status --wait`",
        "`cilium ready`"
      ],
      "answer": "C",
      "explanation": "`cilium status` reports the state of the agent DaemonSet, operator, Hubble and other components. `--wait` blocks until they are ready. https://docs.cilium.io/en/stable/gettingstarted/k8s-install-default/#validate-the-installation"
    },
    {
      "section": "Installation and Configuration",
      "question": "Which command deploys test workloads and checks pod-to-pod, pod-to-service, external and policy connectivity in your cluster?",
      "options": [
        "`cilium connectivity test`",
        "`cilium-dbg ping`",
        "`cilium status --verbose`",
        "`hubble observe --test`"
      ],
      "answer": "A",
      "explanation": "The connectivity test creates a `cilium-test` namespace and runs a suite of checks covering networking and policy enforcement. https://docs.cilium.io/en/stable/gettingstarted/k8s-install-default/#validate-the-installation"
    },
    {
      "section": "Installation and Configuration",
      "question": "How do you view Cilium's current configuration with the Cilium CLI?",
      "options": [
        "`kubectl get ciliumconfig`",
        "`cilium status --config`",
        "`cilium settings`",
        "`cilium config view`"
      ],
      "answer": "D",
      "explanation": "`cilium config view` prints the keys from the `cilium-config` ConfigMap. `cilium config set <key> <value>` changes one. https://docs.cilium.io/en/stable/cheatsheet/"
    },
    {
      "section": "Installation and Configuration",
      "question": "Where is the configuration of the Cilium agent stored in a typical installation?",
      "options": [
        "In the `cilium-config` ConfigMap in the kube-system namespace",
        "In a CiliumNetworkPolicy named config",
        "In the kube-proxy ConfigMap",
        "In /etc/cilium.yaml on the control plane"
      ],
      "answer": "A",
      "explanation": "The Helm chart and `cilium install` render settings into the `cilium-config` ConfigMap, which the agent and operator read at start. https://docs.cilium.io/en/stable/configuration/"
    },
    {
      "section": "Installation and Configuration",
      "question": "You need to collect logs, configuration and state from all Cilium components for a bug report. Which command does this?",
      "options": [
        "`hubble export`",
        "`kubectl cluster-info dump`",
        "`cilium status --all`",
        "`cilium sysdump`"
      ],
      "answer": "D",
      "explanation": "`cilium sysdump` gathers agent and operator logs, eBPF map contents, configuration and Kubernetes resources into one archive. https://docs.cilium.io/en/stable/operations/troubleshooting/#automatic-log-state-collection"
    },
    {
      "section": "Installation and Configuration",
      "question": "You want to see the endpoints that the agent on one node manages. Which command runs the agent's debug CLI inside the Cilium pod?",
      "options": [
        "`kubectl get endpoints -n kube-system`",
        "`kubectl -n kube-system exec ds/cilium -- cilium-dbg endpoint list`",
        "`cilium endpoint list` on your laptop",
        "`hubble endpoints`"
      ],
      "answer": "B",
      "explanation": "The in-pod CLI is `cilium-dbg` (it was called `cilium` before 1.15). It talks to the local agent's API. The `cilium` CLI on your laptop is a separate tool for install and cluster-level tasks. https://docs.cilium.io/en/stable/cheatsheet/"
    },
    {
      "section": "Network Observability",
      "question": "Where does Hubble get the flow data that it shows?",
      "options": [
        "From a sidecar in every pod",
        "From iptables logs on each node",
        "From kube-proxy metrics",
        "From the Hubble server built into each Cilium agent, which reads events from the eBPF datapath"
      ],
      "answer": "D",
      "explanation": "Hubble is part of the agent, so it sees flows as the eBPF datapath processes them, with identity and policy verdicts attached. https://docs.cilium.io/en/stable/observability/hubble/"
    },
    {
      "section": "Network Observability",
      "question": "What is the role of Hubble Relay?",
      "options": [
        "It enforces L7 policy",
        "It aggregates the flows from the Hubble servers on all nodes, so the CLI and UI get a cluster-wide view",
        "It forwards pod traffic between nodes",
        "It stores flows long-term in a database"
      ],
      "answer": "B",
      "explanation": "Each agent's Hubble server only sees its node. Relay connects to all of them (port 4244) and serves the combined API (port 4245) to the Hubble CLI and UI. https://docs.cilium.io/en/stable/observability/hubble/#hubble-relay"
    },
    {
      "section": "Network Observability",
      "question": "Which command shows the traffic to and from pod `frontend` in namespace `shop` that was dropped?",
      "options": [
        "`kubectl logs shop/frontend --dropped`",
        "`cilium status --drops shop/frontend`",
        "`hubble list drops frontend`",
        "`hubble observe --pod shop/frontend --verdict DROPPED`"
      ],
      "answer": "D",
      "explanation": "`hubble observe` filters flows with flags such as `--pod`, `--namespace`, `--verdict`, `--protocol` and `--follow`. https://docs.cilium.io/en/stable/observability/hubble/hubble-cli/"
    },
    {
      "section": "Network Observability",
      "question": "Hubble shows only L3/L4 flows for a service, but you want to see HTTP methods, paths and status codes. What do you need?",
      "options": [
        "Restart the pods with debug logging",
        "Install a service mesh sidecar",
        "Nothing; Hubble always shows full HTTP details",
        "A CiliumNetworkPolicy with L7 HTTP rules for that traffic, so it goes through Cilium's Envoy proxy"
      ],
      "answer": "D",
      "explanation": "L7 visibility comes from the proxy. When an L7 rule matches the traffic, Envoy parses it and Hubble reports HTTP, DNS or Kafka details. https://docs.cilium.io/en/stable/observability/visibility/"
    },
    {
      "section": "Network Observability",
      "question": "Which command enables Hubble together with the Hubble UI on an existing installation?",
      "options": [
        "`hubble install --ui`",
        "`cilium hubble enable --ui`",
        "`cilium install --hubble-only`",
        "`kubectl apply -f hubble-ui.yaml`"
      ],
      "answer": "B",
      "explanation": "`cilium hubble enable --ui` deploys Hubble Relay and the UI. Then `cilium hubble ui` opens the service map in your browser. https://docs.cilium.io/en/stable/observability/hubble/hubble-ui/"
    },
    {
      "section": "Network Observability",
      "question": "How do you make Hubble's flow data available to Prometheus and Grafana?",
      "options": [
        "Enable Hubble metrics (for example dns, drop, tcp, flow, http) with `hubble.metrics.enabled`",
        "Point Prometheus at the Hubble UI",
        "Export iptables counters",
        "Nothing; Hubble does not support metrics"
      ],
      "answer": "A",
      "explanation": "Hubble can turn flows into Prometheus metrics. You choose which metric groups to enable, then scrape the agents. https://docs.cilium.io/en/stable/observability/metrics/#hubble-metrics"
    },
    {
      "section": "Cluster Mesh",
      "question": "Which is a requirement for connecting two clusters with Cluster Mesh?",
      "options": [
        "Both clusters must use the same node names",
        "Each cluster has a unique cluster name and cluster ID, and their pod CIDRs do not overlap",
        "Both clusters must share one etcd",
        "Both clusters must run in the same cloud region"
      ],
      "answer": "B",
      "explanation": "Cluster Mesh needs a unique `cluster.name` and `cluster.id` (1 to 255 by default), non-overlapping PodCIDRs, and IP connectivity between nodes of all clusters. https://docs.cilium.io/en/stable/network/clustermesh/clustermesh/#prerequisites"
    },
    {
      "section": "Cluster Mesh",
      "question": "What does the clustermesh-apiserver do?",
      "options": [
        "It exposes a cluster's state (identities, services, endpoints) in an etcd instance that agents in the other clusters connect to",
        "It routes all cross-cluster traffic through itself",
        "It replaces the Kubernetes API server",
        "It runs connectivity tests between clusters"
      ],
      "answer": "A",
      "explanation": "Each cluster runs a clustermesh-apiserver that publishes its state. Agents in remote clusters read it, while data traffic flows directly between nodes. https://docs.cilium.io/en/stable/network/clustermesh/clustermesh/"
    },
    {
      "section": "Cluster Mesh",
      "question": "Which CLI sequence sets up Cluster Mesh between the contexts `east` and `west`?",
      "options": [
        "`hubble connect east west`",
        "`kubectl join cluster west`",
        "`cilium clustermesh enable` in both, then `cilium clustermesh connect --context east --destination-context west`",
        "`cilium install --mesh west` only"
      ],
      "answer": "C",
      "explanation": "`enable` deploys the clustermesh-apiserver in each cluster, `connect` exchanges the connection details, and `cilium clustermesh status --wait` confirms it. https://docs.cilium.io/en/stable/network/clustermesh/clustermesh/"
    },
    {
      "section": "Cluster Mesh",
      "question": "How do you make a Service load-balance across matching backends in all meshed clusters?",
      "options": [
        "Nothing; all Services are global by default",
        "Create an ExternalName Service pointing at the other cluster",
        "Use a CiliumClusterwideNetworkPolicy",
        "Create the Service with the same name and namespace in each cluster and add the annotation `service.cilium.io/global: \"true\"`"
      ],
      "answer": "D",
      "explanation": "Global services merge the backends of Services that share a name and namespace across clusters. https://docs.cilium.io/en/stable/network/clustermesh/services/"
    },
    {
      "section": "Cluster Mesh",
      "question": "For a global service, you want to send traffic to local backends and fail over to remote clusters only when no local backend is healthy. Which annotation does that?",
      "options": [
        "`service.cilium.io/affinity: \"local\"`",
        "`service.cilium.io/global: \"false\"`",
        "`service.cilium.io/affinity: \"remote\"`",
        "`service.cilium.io/shared: \"false\"`"
      ],
      "answer": "A",
      "explanation": "With `affinity: local`, Cilium prefers backends in the local cluster and uses remote ones only when no local backends are available. https://docs.cilium.io/en/stable/network/clustermesh/affinity/"
    },
    {
      "section": "Cluster Mesh",
      "question": "In a meshed setup, how can a CiliumNetworkPolicy allow traffic only from pods in cluster `east`?",
      "options": [
        "Allow the CIDR of east's load balancer",
        "Add `clusterName: east` under metadata",
        "Match on the label `io.cilium.k8s.policy.cluster: east` in the rule's endpoint selector",
        "Use the `world` entity"
      ],
      "answer": "C",
      "explanation": "Cilium adds the cluster name as a label to every identity, so policies can select pods by cluster. https://docs.cilium.io/en/stable/network/clustermesh/policy/"
    },
    {
      "section": "eBPF",
      "question": "What keeps an eBPF program from crashing or hanging the kernel when it is loaded?",
      "options": [
        "A kernel module that Cilium compiles for each node",
        "Running the program in user space",
        "The in-kernel verifier, which checks the program is safe (for example, bounded loops and valid memory access) before it runs",
        "Hubble monitoring each program"
      ],
      "answer": "C",
      "explanation": "Every eBPF program passes through the verifier, then is JIT-compiled to native code. That is how eBPF changes kernel behavior without kernel modules or recompiling. https://ebpf.io/what-is-ebpf/"
    },
    {
      "section": "eBPF",
      "question": "What are eBPF maps used for in Cilium?",
      "options": [
        "Storing state shared between eBPF programs and user space, such as policy, connection tracking, services and identities",
        "Drawing the Hubble service map",
        "Storing Helm values",
        "Mapping container images to nodes"
      ],
      "answer": "A",
      "explanation": "Maps are kernel key-value stores. The agent writes policy and service data into them, and the datapath programs read them per packet. https://docs.cilium.io/en/stable/network/ebpf/maps/"
    },
    {
      "section": "eBPF",
      "question": "Which eBPF hook processes packets earliest, in the network driver, before the kernel allocates a socket buffer?",
      "options": [
        "XDP (eXpress Data Path)",
        "Socket hooks",
        "Netfilter OUTPUT",
        "tc (traffic control)"
      ],
      "answer": "A",
      "explanation": "XDP runs at the driver level, which makes it ideal for fast drops and load-balancer acceleration. tc hooks run later, after the packet enters the networking stack. https://docs.cilium.io/en/stable/network/ebpf/intro/"
    },
    {
      "section": "eBPF",
      "question": "Why does Cilium's eBPF datapath scale better than iptables as the number of services and rules grows?",
      "options": [
        "iptables cannot handle TCP",
        "eBPF uses hash-table lookups, while iptables evaluates rules in sequential chains and rewrites tables on every update",
        "eBPF caches DNS responses",
        "eBPF runs in user space, which is faster"
      ],
      "answer": "B",
      "explanation": "iptables matching is linear in the number of rules, and updates replace whole tables. eBPF maps give near-constant lookup time and can be updated incrementally. https://cilium.io/blog/2018/04/17/why-is-the-kernel-community-replacing-iptables/"
    },
    {
      "section": "eBPF",
      "question": "What does Cilium's socket-level load balancing do?",
      "options": [
        "It moves all services into Envoy",
        "It load-balances DNS queries only",
        "It runs a load balancer inside each pod",
        "It translates a Service IP to a backend IP when the application calls connect(), so packets need no per-packet NAT"
      ],
      "answer": "D",
      "explanation": "eBPF programs on socket hooks pick the backend once, at connect time (or sendmsg for UDP), which removes per-packet DNAT for in-cluster traffic. https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/#socket-loadbalancer-bypass-in-pod-namespace"
    },
    {
      "section": "eBPF",
      "question": "Which statement about eBPF is true?",
      "options": [
        "It only works on Windows",
        "It lets sandboxed programs run in the Linux kernel at defined hook points, without changing kernel source or loading kernel modules",
        "It is a container runtime",
        "It requires a custom-compiled kernel"
      ],
      "answer": "B",
      "explanation": "eBPF programs are event-driven and attach to hooks such as network interfaces, sockets, system calls and tracepoints. https://ebpf.io/what-is-ebpf/"
    },
    {
      "section": "BGP and External Networking",
      "question": "On a bare-metal cluster, you want to advertise LoadBalancer Service IPs to your top-of-rack routers. Which Cilium features do this?",
      "options": [
        "LB IPAM (CiliumLoadBalancerIPPool) to assign the IPs and the BGP control plane to advertise them",
        "Hubble Relay and Hubble UI",
        "Cluster Mesh global services",
        "WireGuard encryption"
      ],
      "answer": "A",
      "explanation": "LB IPAM gives LoadBalancer Services addresses from a pool, and the BGP control plane (enabled with `bgpControlPlane.enabled=true`) advertises them to peers. https://docs.cilium.io/en/stable/network/lb-ipam/"
    },
    {
      "section": "BGP and External Networking",
      "question": "Traffic from certain pods to an external database must leave the cluster from one fixed source IP so a firewall can allow it. Which feature fits?",
      "options": [
        "Cluster Mesh",
        "Egress gateway, configured with a CiliumEgressGatewayPolicy",
        "Hubble metrics",
        "L2 announcements"
      ],
      "answer": "B",
      "explanation": "An egress gateway policy routes selected pods' traffic through chosen gateway nodes and masquerades it to a predictable IP. https://docs.cilium.io/en/stable/network/egress-gateway/egress-gateway/"
    },
    {
      "section": "BGP and External Networking",
      "question": "Your cluster runs on a flat L2 network without BGP routers. How can Cilium make LoadBalancer IPs reachable from other hosts on that network?",
      "options": [
        "Native routing with no other settings",
        "L2 announcements, where Cilium answers ARP requests for the Service IPs (CiliumL2AnnouncementPolicy)",
        "Egress gateway",
        "A NodePort on port 80"
      ],
      "answer": "B",
      "explanation": "With L2 announcements, one node answers ARP for each LoadBalancer IP, so clients on the same L2 segment can reach it without BGP. https://docs.cilium.io/en/stable/network/l2-announcements/"
    }
  ]
});
