// A New Hope. Questions from https://gitlab.com/cncf-exams/certified-cillium-associate-cca
// See CONTRIBUTING.md for the format.
CCA.addExam({
  "id": "a-new-hope",
  "title": "A New Hope",
  "description": "Where every journey starts. Covers every CCA domain, section by section.",
  "icon": "icons/a-new-hope.svg",
  "source": {
    "name": "cncf-exams / certified-cillium-associate-cca (GitLab)",
    "url": "https://gitlab.com/cncf-exams/certified-cillium-associate-cca"
  },
  "questions": [
    {
      "section": "Architecture",
      "question": "Which component of Cilium is responsible for monitoring and enforcing network policies on each Kubernetes node?",
      "options": [
        "Cilium Operator",
        "Cilium Hubble",
        "Cilium Agent",
        "Cilium CLI"
      ],
      "answer": "C",
      "explanation": "The Cilium Agent runs on each node as a DaemonSet and is responsible for interacting with the Linux kernel to program eBPF, monitor, and enforce network policies. The Operator handles cluster-wide tasks, Hubble provides observability, and the CLI is a management tool."
    },
    {
      "section": "Architecture",
      "question": "In Cilium, what does the term \"identity\" refer to?",
      "options": [
        "The unique IP address assigned to a pod",
        "The security context of a container",
        "A numeric identifier derived from pod labels that represents workload security identity",
        "The digital certificate used for encryption"
      ],
      "answer": "C",
      "explanation": "In Cilium, \"identity\" refers to a numeric identifier derived from a pod's set of labels. This identity is used for policy enforcement, allowing Cilium to implement security policies based on workload characteristics rather than IP addresses, which can change."
    },
    {
      "section": "Architecture",
      "question": "Which Cilium datapath mode does NOT use overlay encapsulation for pod-to-pod traffic across nodes?",
      "options": [
        "VXLAN",
        "Geneve",
        "Native routing",
        "IPsec"
      ],
      "answer": "C",
      "explanation": "Native routing (or direct routing) does not use encapsulation for pod-to-pod traffic. Instead, it routes traffic directly between nodes using the underlying network infrastructure. VXLAN and Geneve are overlay encapsulation protocols, and IPsec provides encryption but is typically used with encapsulation."
    },
    {
      "section": "Architecture",
      "question": "Which of the following is NOT a supported IPAM mode in Cilium?",
      "options": [
        "Cluster Pool",
        "Kubernetes Host Scope",
        "CRD-based",
        "Kubernetes PodCIDR",
        "Host-Local"
      ],
      "answer": "E",
      "explanation": "Cilium supports several IPAM modes including Cluster Pool (default), Kubernetes (using PodCIDR from the node spec), and CRD-based IPAM, but \"Host-Local\" is not a supported IPAM mode in Cilium."
    },
    {
      "section": "Architecture",
      "question": "What does Hubble provide in a Cilium deployment?",
      "options": [
        "Encryption for pod-to-pod traffic",
        "Service load balancing",
        "Network observability and monitoring",
        "Identity-based authentication"
      ],
      "answer": "C",
      "explanation": "Hubble is Cilium's observability layer that provides visibility into network traffic and security events. It allows users to observe and understand network flows, troubleshoot connectivity issues, and monitor network policy enforcement."
    },
    {
      "section": "Architecture",
      "question": "Which Cilium component is responsible for cluster-wide coordination tasks such as IPAM and CRD management?",
      "options": [
        "Cilium Agent",
        "Cilium CLI",
        "Cilium Hubble",
        "Cilium Operator"
      ],
      "answer": "D",
      "explanation": "The Cilium Operator handles cluster-wide tasks such as managing IPAM (IP address management), synchronizing CRDs (Custom Resource Definitions), and coordinating activities that require a global view of the cluster."
    },
    {
      "section": "Architecture",
      "question": "When using the Cilium eBPF native datapath, at which point in the kernel are packets processed?",
      "options": [
        "Only after they reach user space",
        "Only before they enter the network stack",
        "Directly in the kernel at various hook points",
        "In a separate network namespace"
      ],
      "answer": "C",
      "explanation": "Cilium's eBPF native datapath processes packets directly in the Linux kernel at various hook points, such as XDP (eXpress Data Path), TC (Traffic Control), and socket operations, without requiring transitions to user space."
    },
    {
      "section": "Architecture",
      "question": "Which statement about Cilium's identity-based security is true?",
      "options": [
        "It assigns identities based only on the pod's IP address",
        "It requires manual identity assignment for each pod",
        "It allows policies to remain valid even when pod IP addresses change",
        "It can only identify pods within the same namespace"
      ],
      "answer": "C",
      "explanation": "Cilium's identity-based security model assigns identities based on pod labels rather than IP addresses. This means security policies remain valid even when pod IP addresses change due to restarts or rescheduling, providing more reliable and consistent security."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which of the following is true about CiliumNetworkPolicy compared to Kubernetes NetworkPolicy?",
      "options": [
        "CiliumNetworkPolicy only supports Layer 3/4 filtering",
        "CiliumNetworkPolicy can enforce restrictions based on DNS/FQDN",
        "CiliumNetworkPolicy requires a sidecar proxy for enforcement",
        "CiliumNetworkPolicy cannot be used alongside Kubernetes NetworkPolicy"
      ],
      "answer": "B",
      "explanation": "Unlike standard Kubernetes NetworkPolicy, CiliumNetworkPolicy can enforce restrictions based on DNS/FQDN names using the toFQDNs field, allowing egress filtering based on domain names rather than just IP addresses."
    },
    {
      "section": "Cilium Network Policy",
      "question": "In a default-deny policy enforcement mode, what happens to traffic when no Cilium Network Policy selects a pod?",
      "options": [
        "All traffic to and from the pod is allowed",
        "All traffic to and from the pod is denied",
        "Only traffic within the same namespace is allowed",
        "Only traffic from system pods is allowed"
      ],
      "answer": "B",
      "explanation": "In default-deny mode, if no network policy selects a pod, all traffic to and from that pod is denied. This implements a \"zero-trust\" approach where connectivity must be explicitly allowed by a policy."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which policy enforcement mode in Cilium enforces policies only on endpoints that match at least one network policy?",
      "options": [
        "default",
        "always",
        "never",
        "selective"
      ],
      "answer": "C",
      "explanation": "The \"never\" enforcement mode only applies policies to endpoints that match at least one network policy. This is different from \"default\" (which denies traffic to pods without matching policies) and \"always\" (which enforces policies on all endpoints)."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which of the following is a valid Layer 7 protocol rule that can be enforced by Cilium?",
      "options": [
        "Restricting access based on HTTP methods and paths",
        "Filtering traffic based on the pod's startup time",
        "Allowing traffic only when the node CPU usage is below a threshold",
        "Limiting bandwidth for specific pods"
      ],
      "answer": "A",
      "explanation": "Cilium can enforce Layer 7 protocol rules such as restricting access based on HTTP methods and paths, allowing fine-grained API-level access control."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which component of the following CiliumNetworkPolicy defines which pods the policy applies to?\n```yaml\napiVersion: \"cilium.io/v2\"\nkind: CiliumNetworkPolicy\nmetadata:\n  name: \"secure-api\"\nspec:\n  endpointSelector:\n    matchLabels:\n      app: api\n  ingress:\n  - fromEndpoints:\n    - matchLabels:\n        app: frontend\n```",
      "options": [
        "metadata",
        "ingress",
        "endpointSelector",
        "fromEndpoints"
      ],
      "answer": "C",
      "explanation": "The endpointSelector field defines which pods the policy applies to by selecting pods based on labels. In this example, the policy applies to pods with the label \"app: api\"."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which annotation can be used to disable policy enforcement on a specific namespace?",
      "options": [
        "io.cilium.k8s.policy.enforce=false",
        "policies.cilium.io/disabled=true",
        "io.cilium.k8s.policy.enforcement=false",
        "cilium.io/disable-policy=true"
      ],
      "answer": "C",
      "explanation": "The annotation \"io.cilium.k8s.policy.enforcement=false\" can be used to disable policy enforcement for a specific namespace, regardless of the global enforcement mode."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which Cilium policy feature allows restricting egress traffic to specific domain names rather than IP addresses?",
      "options": [
        "toCIDR",
        "toFQDNs",
        "toEndpoints",
        "toDNS"
      ],
      "answer": "B",
      "explanation": "The toFQDNs feature in Cilium policies allows restricting egress traffic to specific domain names rather than IP addresses, which is particularly useful for accessing external services with dynamic IPs."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which of the following would allow traffic only from pods labeled as \"app=frontend\" to access the \"/api/v1/public\" HTTP path?",
      "options": [
        "```yaml\ningress:\n- fromEndpoints:\n  - matchLabels:\n      app: frontend\n  toPorts:\n  - ports:\n    - port: \"80\"\n      protocol: TCP\n    rules:\n      http:\n      - method: \"GET\"\n        path: \"/api/v1/public\"\n```",
        "```yaml\ningress:\n- fromEndpoints:\n  - matchLabels:\n      app: frontend\n  http:\n  - method: \"GET\"\n    path: \"/api/v1/public\"\n```",
        "```yaml\ningress:\n- fromCIDR:\n  - 10.0.0.0/16\n  toPorts:\n  - ports:\n    - port: \"80\"\n      protocol: TCP\n    http:\n    - method: \"GET\"\n      path: \"/api/v1/public\"\n```",
        "```yaml\ningress:\n- fromEndpoints:\n  - matchLabels:\n      app: frontend\n  toPorts:\n  - ports:\n    - port: \"80\"\n      protocol: TCP\n  http:\n  - method: \"GET\"\n    path: \"/api/v1/public\"\n```"
      ],
      "answer": "A",
      "explanation": "This is the correct structure for a Cilium L7 policy that allows traffic only from pods labeled as \"app=frontend\" to access the \"/api/v1/public\" HTTP path. The http rules must be nested under toPorts and within a rules section."
    },
    {
      "section": "Service Mesh",
      "question": "Which feature does Cilium Service Mesh offer that traditional sidecar-based service meshes do not?",
      "options": [
        "mTLS encryption between services",
        "Traffic routing based on HTTP headers",
        "Sidecarless architecture using eBPF",
        "Circuit breaking for backend services"
      ],
      "answer": "C",
      "explanation": "Cilium Service Mesh uniquely offers a sidecarless architecture using eBPF, which implements service mesh functions directly in the kernel without requiring proxy sidecars. Traditional service meshes like Istio or Linkerd require sidecar proxies in each pod."
    },
    {
      "section": "Service Mesh",
      "question": "When using Cilium as an Ingress Controller, which annotation makes a service accessible globally across clusters?",
      "options": [
        "kubernetes.io/ingress.class: cilium",
        "io.cilium/global-service: \"true\"",
        "cilium.io/ingress-global: \"true\"",
        "service.cilium.io/global: \"true\""
      ],
      "answer": "D",
      "explanation": "The annotation \"service.cilium.io/global: \"true\"\" makes a service accessible globally across clusters in a Cilium Cluster Mesh."
    },
    {
      "section": "Service Mesh",
      "question": "What is the primary advantage of Cilium's sidecarless service mesh architecture compared to traditional service meshes?",
      "options": [
        "It offers more protocol-awareness for L7 filtering",
        "It provides better integration with cloud provider load balancers",
        "It significantly reduces resource overhead and performance impact",
        "It simplifies certificate management for mTLS"
      ],
      "answer": "C",
      "explanation": "The primary advantage of Cilium's sidecarless service mesh architecture is the significant reduction in resource overhead and performance impact. Without sidecars, there's no need for the additional containers, memory, and CPU overhead, and traffic doesn't need to be redirected through proxies."
    },
    {
      "section": "Service Mesh",
      "question": "Which API does Cilium implement to provide advanced traffic routing capabilities beyond Kubernetes Ingress?",
      "options": [
        "Istio Virtual Service API",
        "Gateway API",
        "NGINX Controller API",
        "Traefik IngressRoute API"
      ],
      "answer": "B",
      "explanation": "Cilium implements the Gateway API, which is a new standard API for Kubernetes that provides more advanced traffic routing capabilities beyond the traditional Ingress resource."
    },
    {
      "section": "Service Mesh",
      "question": "Which of the following is NOT a traffic management feature provided by Cilium Service Mesh?",
      "options": [
        "Canary deployments with percentage-based traffic splitting",
        "Traffic routing based on HTTP headers",
        "Automatic sidecar proxy injection",
        "Circuit breaking and outlier detection"
      ],
      "answer": "C",
      "explanation": "Cilium Service Mesh does NOT provide automatic sidecar proxy injection because it uses a sidecarless architecture. It does provide the other features like canary deployments, traffic routing based on HTTP headers, and circuit breaking."
    },
    {
      "section": "Service Mesh",
      "question": "How does Cilium implement mutual TLS (mTLS) between services?",
      "options": [
        "Using IPsec encryption in the kernel",
        "Through sidecar proxies that handle TLS termination",
        "Using WireGuard for transparent encryption",
        "Through eBPF programs that redirect traffic to TLS libraries"
      ],
      "answer": "A",
      "explanation": "Cilium primarily implements mutual TLS (mTLS) between services using IPsec encryption in the kernel, leveraging eBPF to provide efficient, transparent encryption without requiring sidecar proxies."
    },
    {
      "section": "Service Mesh",
      "question": "Which of the following Gateway API resources would you use to define HTTP routing rules for a Gateway?",
      "options": [
        "HTTPRoute",
        "RouteRule",
        "HTTPProxy",
        "GatewayHTTPRoute"
      ],
      "answer": "A",
      "explanation": "In the Gateway API, HTTPRoute is the resource used to define HTTP routing rules for a Gateway. It specifies how HTTP traffic should be routed to backend services based on paths, headers, and other criteria."
    },
    {
      "section": "Service Mesh",
      "question": "In Cilium, what encryption method provides the highest performance for pod-to-pod traffic?",
      "options": [
        "mTLS",
        "WireGuard",
        "IPsec",
        "TLS tunnels"
      ],
      "answer": "B",
      "explanation": "WireGuard typically provides the highest performance for pod-to-pod traffic encryption in Cilium due to its efficient implementation and integration with the Linux kernel."
    },
    {
      "section": "Network Observability",
      "question": "What command would you use to view real-time network flows between pods with Hubble?",
      "options": [
        "`kubectl exec -n kube-system cilium-xxxx -- cilium monitor`",
        "`cilium hubble ui`",
        "`hubble observe --follow`",
        "`kubectl logs -n kube-system hubble-xxx`"
      ],
      "answer": "C",
      "explanation": "The command \"hubble observe --follow\" shows a real-time stream of network flows between pods using Hubble."
    },
    {
      "section": "Network Observability",
      "question": "Which Hubble component is responsible for aggregating flow data from all nodes in a cluster?",
      "options": [
        "Hubble UI",
        "Hubble Relay",
        "Hubble Server",
        "Hubble Collector"
      ],
      "answer": "B",
      "explanation": "Hubble Relay is the component responsible for aggregating flow data from all nodes in a cluster. It collects data from individual Hubble servers running on each node and provides a unified API for querying cluster-wide flow data."
    },
    {
      "section": "Network Observability",
      "question": "Which of the following CLI commands would show HTTP flows with status code 404?",
      "options": [
        "`hubble observe --http-status 404`",
        "`hubble observe --type http --http-status 404`",
        "`hubble observe --protocol http --status-code 404`",
        "`hubble observe --filter \"http.status == 404\"`"
      ],
      "answer": "B",
      "explanation": "The correct command to show HTTP flows with status code 404 is \"hubble observe --type http --http-status 404\". This filters for HTTP traffic and specifically for responses with the 404 status code."
    },
    {
      "section": "Network Observability",
      "question": "To enable Hubble with metrics collection, which Cilium ConfigMap settings are required?",
      "options": [
        "```yaml\nenable-hubble: \"true\"\nhubble-metrics-server: \":9091\"\nhubble-metrics: \"drop,tcp,flow,icmp,http\"\n```",
        "```yaml\nhubble-enabled: \"true\"\nmetrics-server: \":9091\"\nmetrics-types: \"drop,tcp,flow,icmp,http\"\n```",
        "```yaml\nenable-hubble: \"true\"\nenable-metrics: \"true\"\nmetrics-types: \"drop,tcp,flow,icmp,http\"\n```",
        "```yaml\nhubble.enable: \"true\"\nhubble.metrics: \"drop,tcp,flow,icmp,http\"\nhubble.metrics-port: \"9091\"\n```"
      ],
      "answer": "A",
      "explanation": "These are the correct ConfigMap settings to enable Hubble with metrics collection. \"enable-hubble: \"true\"\" enables Hubble itself, \"hubble-metrics-server: \":9091\"\" configures the metrics server port, and \"hubble-metrics: \"drop,tcp,flow,icmp,http\"\" specifies which metric types to collect."
    },
    {
      "section": "Network Observability",
      "question": "What type of information is NOT available in Hubble flow logs?",
      "options": [
        "Pod labels and namespace information",
        "HTTP request methods and paths",
        "TCP connection state and flags",
        "Container resource utilization (CPU/memory)"
      ],
      "answer": "D",
      "explanation": "Hubble flow logs do not include container resource utilization (CPU/memory) information. They focus on network-related data such as pod identities, connection details, and protocol-specific information."
    },
    {
      "section": "Network Observability",
      "question": "Which Hubble CLI command would filter flows to show only traffic that was dropped due to network policies?",
      "options": [
        "`hubble observe --verdict DENIED`",
        "`hubble observe --verdict DROPPED --type policy`",
        "`hubble observe --policy-dropped`",
        "`hubble observe --verdict DROPPED`"
      ],
      "answer": "D",
      "explanation": "The command \"hubble observe --verdict DROPPED\" shows traffic that was dropped for any reason, including due to network policies. While this will show all dropped traffic (not just policy drops), it's the closest match among the options."
    },
    {
      "section": "Installation and Configuration",
      "question": "What command would you use to install Cilium with the CLI?",
      "options": [
        "`kubectl apply -f cilium.yaml`",
        "`kubectl create -f https://get.cilium.io/install`",
        "`cilium install`",
        "`helm install cilium cilium/cilium`"
      ],
      "answer": "C",
      "explanation": "The command \"cilium install\" is used to install Cilium with the CLI. This command automatically detects the Kubernetes environment and applies the appropriate Cilium components."
    },
    {
      "section": "Installation and Configuration",
      "question": "How would you check if all Cilium components are running correctly?",
      "options": [
        "`kubectl get pods -n kube-system | grep cilium`",
        "`cilium status`",
        "`helm status cilium -n kube-system`",
        "`kubectl describe daemonset cilium -n kube-system`"
      ],
      "answer": "B",
      "explanation": "The \"cilium status\" command provides a comprehensive overview of all Cilium components, showing whether they are running correctly and reporting their health status."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which Cilium CLI command would run connectivity tests to verify the cluster's networking?",
      "options": [
        "`cilium connectivity test`",
        "`cilium test connectivity`",
        "`cilium verify networking`",
        "`cilium network test`"
      ],
      "answer": "A",
      "explanation": "The \"cilium connectivity test\" command runs a series of network connectivity tests to verify that the cluster's networking is functioning correctly with Cilium."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which setting would you use in Cilium's configuration to replace kube-proxy functionality completely?",
      "options": [
        "`--set kubeProxyReplacement=true`",
        "`--set enableKubeProxyReplacement=strict`",
        "`--set kubeProxy.enabled=false`",
        "`--set kubeProxyReplacement=strict`"
      ],
      "answer": "D",
      "explanation": "The setting \"--set kubeProxyReplacement=strict\" configures Cilium to completely replace kube-proxy functionality, using eBPF for service load balancing and other functions."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which command shows the current Cilium configuration values?",
      "options": [
        "`cilium config show`",
        "`cilium config`",
        "`cilium settings`",
        "`cilium get config`"
      ],
      "answer": "B",
      "explanation": "The \"cilium config\" command shows the current Cilium configuration values across all agents."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which CLI command would you use to upgrade Cilium to a specific version?",
      "options": [
        "`cilium upgrade --version 1.13.0`",
        "`helm upgrade cilium cilium/cilium --version 1.13.0`",
        "`kubectl patch cilium -n kube-system --type merge -p '{\"version\":\"1.13.0\"}'`",
        "`cilium update 1.13.0`"
      ],
      "answer": "A",
      "explanation": "The \"cilium upgrade --version 1.13.0\" command is used to upgrade Cilium to a specific version using the Cilium CLI. This performs a rolling upgrade of all Cilium components."
    },
    {
      "section": "Installation and Configuration",
      "question": "How can you modify a Cilium agent parameter at runtime?",
      "options": [
        "`cilium config set debug=true`",
        "`kubectl patch daemonset cilium -n kube-system -p '{\"spec\":{\"template\":{\"spec\":{\"containers\":[{\"name\":\"cilium-agent\",\"args\":[\"--debug=true\"]}]}}}}'`",
        "`cilium set-config debug=true`",
        "`kubectl exec -n kube-system cilium-xxxx -- cilium set debug=true`"
      ],
      "answer": "A",
      "explanation": "The \"cilium config set debug=true\" command modifies a Cilium agent parameter at runtime without requiring a restart. This changes the configuration across all Cilium agents."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which Cilium installation method provides the most flexibility for custom configurations?",
      "options": [
        "Cilium CLI",
        "Helm",
        "Operator",
        "Kubernetes manifest"
      ],
      "answer": "B",
      "explanation": "Helm provides the most flexibility for custom configurations when installing Cilium, allowing detailed customization of all parameters through values files and command-line options."
    },
    {
      "section": "Cluster Mesh",
      "question": "What is a requirement for establishing Cilium Cluster Mesh between two clusters?",
      "options": [
        "Both clusters must use the same Kubernetes version",
        "Each cluster must have a unique name and ID",
        "Both clusters must use the same pod CIDR range",
        "The clusters must be in the same cloud provider region"
      ],
      "answer": "B",
      "explanation": "For Cilium Cluster Mesh, each cluster must have a unique name and ID to avoid conflicts when sharing service and endpoint information between clusters."
    },
    {
      "section": "Cluster Mesh",
      "question": "Which command enables Cluster Mesh on a cluster?",
      "options": [
        "`kubectl apply -f clustermesh.yaml`",
        "`cilium cluster mesh enable`",
        "`cilium clustermesh enable`",
        "`kubectl patch configmap -n kube-system cilium-config -p '{\"data\":{\"cluster-mesh-enabled\":\"true\"}}'`"
      ],
      "answer": "C",
      "explanation": "The \"cilium clustermesh enable\" command is used to enable Cluster Mesh on a cluster. This sets up the necessary components for inter-cluster communication."
    },
    {
      "section": "Cluster Mesh",
      "question": "How would you connect two clusters in a Cilium Cluster Mesh?",
      "options": [
        "`cilium clustermesh connect --context=cluster1 --destination-context=cluster2`",
        "`cilium mesh connect cluster1 cluster2`",
        "`kubectl apply -f clustermesh-connection.yaml`",
        "`cilium connect-mesh --source=cluster1 --target=cluster2`"
      ],
      "answer": "A",
      "explanation": "The correct command to connect two clusters in a Cilium Cluster Mesh is \"cilium clustermesh connect --context=cluster1 --destination-context=cluster2\". This exchanges the necessary connection information between clusters."
    },
    {
      "section": "Cluster Mesh",
      "question": "Which annotation makes a Kubernetes Service globally available across a Cluster Mesh?",
      "options": [
        "`cilium.io/global: \"true\"`",
        "`clustermesh.cilium.io/global-service: \"true\"`",
        "`io.cilium/global-service: \"true\"`",
        "`io.cilium/shared-service: \"true\"`"
      ],
      "answer": "C",
      "explanation": "The annotation \"io.cilium/global-service: \"true\"\" makes a Kubernetes Service globally available across a Cluster Mesh, allowing it to be accessed from any cluster in the mesh."
    },
    {
      "section": "Cluster Mesh",
      "question": "When matching pods across clusters in a CiliumNetworkPolicy, which label is used to identify the cluster?",
      "options": [
        "`io.cilium.k8s.policy.cluster`",
        "`cilium.io/cluster`",
        "`kubernetes.io/cluster`",
        "`io.kubernetes.cluster`"
      ],
      "answer": "A",
      "explanation": "When matching pods across clusters in a CiliumNetworkPolicy, the label \"io.cilium.k8s.policy.cluster\" is used to identify the cluster where the pods are running."
    },
    {
      "section": "Cluster Mesh",
      "question": "What command would you use to check if Cluster Mesh is properly connected between clusters?",
      "options": [
        "`cilium mesh status`",
        "`cilium cluster status`",
        "`cilium status --clustermesh`",
        "`cilium clustermesh status`"
      ],
      "answer": "D",
      "explanation": "The \"cilium clustermesh status\" command is used to check if Cluster Mesh is properly connected between clusters, showing connectivity status and other information."
    },
    {
      "section": "eBPF",
      "question": "Which eBPF hook point provides the earliest possible packet interception in the network stack?",
      "options": [
        "TC (Traffic Control)",
        "XDP (eXpress Data Path)",
        "Socket",
        "cgroup"
      ],
      "answer": "B",
      "explanation": "XDP (eXpress Data Path) provides the earliest possible packet interception in the network stack, allowing packets to be processed before they even enter the kernel's networking stack."
    },
    {
      "section": "eBPF",
      "question": "Which advantage does Cilium's eBPF implementation provide over traditional iptables-based solutions?",
      "options": [
        "Wider compatibility with older Linux kernels",
        "Simpler configuration using familiar syntax",
        "Consistent performance regardless of the number of network policies",
        "Better integration with cloud provider networking"
      ],
      "answer": "C",
      "explanation": "Cilium's eBPF implementation provides consistent performance regardless of the number of network policies, unlike iptables-based solutions where performance degrades as the number of rules increases."
    },
    {
      "section": "eBPF",
      "question": "Which feature is NOT enabled by Cilium's use of eBPF?",
      "options": [
        "Socket-based load balancing",
        "Application protocol visibility",
        "Container image vulnerability scanning",
        "Transparent encryption"
      ],
      "answer": "C",
      "explanation": "Cilium's use of eBPF does not enable container image vulnerability scanning. While eBPF enables network visibility, policy enforcement, and encryption, image scanning is a separate security function not directly related to eBPF networking."
    },
    {
      "section": "eBPF",
      "question": "How does Cilium use eBPF maps in its implementation?",
      "options": [
        "Only for storing network policy rules",
        "Only for tracking active connections",
        "For efficiently storing and retrieving data needed by eBPF programs",
        "Only for maintaining identity information"
      ],
      "answer": "C",
      "explanation": "Cilium uses eBPF maps for efficiently storing and retrieving various types of data needed by eBPF programs, including policy information, connection state, routing information, and identity mappings. Maps are a fundamental data structure in eBPF that enable stateful programs."
    },
    {
      "section": "BGP and External Networking",
      "question": "Which Cilium resource is used to configure BGP peering?",
      "options": [
        "CiliumBGPConfig",
        "CiliumBGPPeeringPolicy",
        "CiliumBGPRouter",
        "CiliumBGPAdvertisement"
      ],
      "answer": "B",
      "explanation": "CiliumBGPPeeringPolicy is the Cilium resource used to configure BGP peering. It defines BGP neighbors, ASNs, and which resources should be advertised via BGP."
    },
    {
      "section": "BGP and External Networking",
      "question": "What does Cilium's BGP implementation enable?",
      "options": [
        "Replacing internal Kubernetes CNI functionality",
        "Exposing Kubernetes services to external networks without cloud load balancers",
        "Direct connection between pods across multiple clusters",
        "Automatic service mesh capability"
      ],
      "answer": "B",
      "explanation": "Cilium's BGP implementation enables exposing Kubernetes services to external networks without cloud load balancers by advertising service IPs via BGP to external routers."
    },
    {
      "section": "BGP and External Networking",
      "question": "Which command would you use to check the status of BGP peers in Cilium?",
      "options": [
        "`cilium bgp peers`",
        "`cilium status bgp`",
        "`kubectl get ciliumbgppeers`",
        "`kubectl describe bgp`"
      ],
      "answer": "A",
      "explanation": "The \"cilium bgp peers\" command is used to check the status of BGP peers in Cilium, showing information about peering sessions and their state."
    },
    {
      "section": "BGP and External Networking",
      "question": "In a Cilium BGP configuration, what does the \"exportPodCIDR\" setting control?",
      "options": [
        "Whether pod IPs are directly accessible from outside the cluster",
        "Whether the pod CIDR block is advertised via BGP to peers",
        "Whether pods can initiate connections to external networks",
        "Whether the pod CIDR information is exposed in API endpoints"
      ],
      "answer": "B",
      "explanation": "In a Cilium BGP configuration, the \"exportPodCIDR\" setting controls whether the pod CIDR block is advertised via BGP to peers. When set to true, the node's pod CIDR will be included in BGP advertisements. You may now review your answers and check your understanding using the explanations provided. This practice exam covers the core competencies required for the Cilium Certified Associate exam."
    }
  ]
});
