// The Empire Strikes Back. Questions from https://gitlab.com/cncf-exams/certified-cillium-associate-cca
// See CONTRIBUTING.md for the format.
CCA.addExam({
  "id": "empire-strikes-back",
  "title": "The Empire Strikes Back",
  "description": "The tough middle chapter: YAML-heavy questions on policies, service mesh and Gateway API.",
  "icon": "icons/empire-strikes-back.svg",
  "source": {
    "name": "cncf-exams / certified-cillium-associate-cca (GitLab)",
    "url": "https://gitlab.com/cncf-exams/certified-cillium-associate-cca"
  },
  "questions": [
    {
      "section": "Architecture and Installation",
      "question": "Which network protocol does Cilium support for pod-to-pod encryption?",
      "options": [
        "OpenVPN",
        "IPsec",
        "SSL",
        "SSH tunneling"
      ],
      "answer": "B",
      "explanation": "Cilium supports IPsec for encrypting pod-to-pod traffic, which provides secure communication at the IP layer. WireGuard is also supported in newer versions, but IPsec is the classic solution. OpenVPN and SSH tunneling are not natively supported by Cilium."
    },
    {
      "section": "Architecture and Installation",
      "question": "In which Linux kernel version did eBPF functionality first become sufficiently mature for Cilium's needs?",
      "options": [
        "3.10",
        "4.8",
        "5.0",
        "2.6"
      ],
      "answer": "B",
      "explanation": "Kernel version 4.8 was the first version where eBPF functionality became sufficiently mature for Cilium's needs, including the necessary hooks and map types. While newer kernels (5.x+) provide more advanced features, 4.8 is generally considered the minimum version for basic Cilium functionality."
    },
    {
      "section": "Architecture and Installation",
      "question": "What is the purpose of the Cilium CNI plugin binary?",
      "options": [
        "To interface with the Kubernetes Container Runtime Interface",
        "To provide a user interface for Cilium configuration",
        "To handle all BGP peering with external routers",
        "To implement the Container Network Interface specification for pod networking"
      ],
      "answer": "D",
      "explanation": "The Cilium CNI plugin binary implements the Container Network Interface (CNI) specification, which is how Kubernetes delegates network setup to Cilium. It's responsible for creating pod network interfaces, configuring routes, and setting up the networking when pods are created."
    },
    {
      "section": "Architecture and Installation",
      "question": "When using the `cilium status` command, which status indicator suggests that Cilium might not be functioning correctly?",
      "options": [
        "`PodCIDR: 10.0.0.0/24`",
        "`KubeProxyReplacement: Strict`",
        "`Controller: 32/35 healthy`",
        "`Kubernetes: Ok 1.24 (v1.24.8)`"
      ],
      "answer": "C",
      "explanation": "The status indicator showing \"Controller: 32/35 healthy\" suggests that not all Cilium controllers are functioning correctly (only 32 out of 35 are healthy). This indicates a potential issue that should be investigated, as all controllers should ideally be in a healthy state."
    },
    {
      "section": "Architecture and Installation",
      "question": "What happens when you run `cilium connectivity test` command?",
      "options": [
        "It modifies your network policies to ensure everything is connected",
        "It creates test pods in a dedicated namespace to validate network connectivity",
        "It simulates traffic between existing pods to check firewall rules",
        "It connects to external services to verify egress connectivity"
      ],
      "answer": "B",
      "explanation": "The `cilium connectivity test` command creates test pods in a dedicated namespace (typically \"cilium-test\") to perform a series of connectivity tests. These tests validate that pod-to-pod communication, service resolution, and policy enforcement are working correctly."
    },
    {
      "section": "Architecture and Installation",
      "question": "Which component of Cilium performs load balancing of Kubernetes services?",
      "options": [
        "Hubble",
        "Cilium Operator",
        "eBPF programs deployed by the Cilium agent",
        "kube-proxy"
      ],
      "answer": "C",
      "explanation": "In Cilium, service load balancing is performed by eBPF programs that are compiled and deployed by the Cilium agent. These programs efficiently implement the service selection logic directly in the kernel, eliminating the need for kube-proxy."
    },
    {
      "section": "Architecture and Installation",
      "question": "Which command upgrades Cilium while overriding specific configuration values?",
      "options": [
        "`cilium config upgrade --set monitoring.enabled=true`",
        "`cilium install --version 1.14.0 --set monitoring.enabled=true`",
        "`cilium upgrade --version 1.14.0 --helm-set monitoring.enabled=true`",
        "`cilium upgrade --config monitoring.enabled=true --version 1.14.0`"
      ],
      "answer": "C",
      "explanation": "The correct command to upgrade Cilium while overriding specific configuration values is `cilium upgrade --version 1.14.0 --helm-set monitoring.enabled=true`. This uses the `--helm-set` flag to pass configuration values to the underlying Helm installation."
    },
    {
      "section": "Cilium Network Policy",
      "question": "The following standard Kubernetes NetworkPolicy allows traffic from the \"frontend\" namespace to a pod labeled \"app: backend\". Which CiliumNetworkPolicy provides equivalent functionality?\n```yaml\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-frontend\n  namespace: backend\nspec:\n  podSelector:\n    matchLabels:\n      app: backend\n  ingress:\n  - from:\n    - namespaceSelector:\n        matchLabels:\n          name: frontend\n  policyTypes:\n  - Ingress\n```",
      "options": [
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: allow-frontend\n  namespace: backend\nspec:\n  endpointSelector:\n    matchLabels:\n      app: backend\n  ingress:\n  - fromNamespaces:\n    - matchLabels:\n        name: frontend\n```",
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: allow-frontend\n  namespace: backend\nspec:\n  endpointSelector:\n    matchLabels:\n      app: backend\n  ingress:\n  - fromEndpoints:\n    - matchLabels:\n        io.kubernetes.pod.namespace: frontend\n```",
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: allow-frontend\n  namespace: backend\nspec:\n  endpointSelector:\n    matchLabels:\n      app: backend\n  ingress:\n  - fromCIDR:\n    - 10.0.0.0/16\n```",
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: allow-frontend\n  namespace: backend\nspec:\n  endpointSelector:\n    matchLabels:\n      app: backend\n  ingress:\n  - fromEntities:\n    - \"frontend\"\n```"
      ],
      "answer": "B",
      "explanation": "This CiliumNetworkPolicy is equivalent to the Kubernetes NetworkPolicy. It selects pods with the label \"app: backend\" and allows ingress traffic from any pod in the \"frontend\" namespace by using the special \"io.kubernetes.pod.namespace\" label that Cilium automatically adds to all endpoints."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which field in a CiliumNetworkPolicy allows restricting traffic based on specific DNS names?",
      "options": [
        "`toDNS`",
        "`toFQDN`",
        "`toDomains`",
        "`toHostnames`"
      ],
      "answer": "B",
      "explanation": "The `toFQDN` field in a CiliumNetworkPolicy allows restricting traffic based on specific DNS names. This enables policies based on domain names rather than IP addresses, which is particularly useful for external services with changing IPs."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which of the following policies would correctly restrict access to only allow GET requests to `/api/public`?",
      "options": [
        "```yaml\ningress:\n- toPorts:\n  - ports:\n    - port: \"80\"\n      protocol: TCP\n    rules:\n      http:\n      - method: \"GET\"\n        path: \"/api/public\"\n```",
        "```yaml\ningress:\n- toPorts:\n  - ports:\n    - port: \"80\"\n      protocol: TCP\n  http:\n  - method: \"GET\"\n    path: \"/api/public\"\n```",
        "```yaml\ningress:\n- fromEndpoints:\n  - matchLabels: {}\n  toPorts:\n  - ports:\n    - port: \"80\"\n  http:\n    method: \"GET\"\n    path: \"/api/public\"\n```",
        "```yaml\ningress:\n- http:\n  - method: \"GET\"\n    path: \"/api/public\"\n  toPorts:\n  - ports:\n    - port: \"80\"\n      protocol: TCP\n```"
      ],
      "answer": "A",
      "explanation": "This is the correct structure for a Cilium L7 policy that restricts access to only allow GET requests to `/api/public`. In Cilium L7 policies, the rules containing protocol-specific filters (like http) must be nested under the toPorts section. The rule structure has `toPorts` containing both `ports` and `rules` sections."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Convert the following Kubernetes NetworkPolicy that denies all egress traffic except DNS to an equivalent CiliumNetworkPolicy:\n```yaml\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: deny-all-except-dns\nspec:\n  podSelector: {}\n  policyTypes:\n  - Egress\n  egress:\n  - to:\n    - namespaceSelector:\n        matchLabels:\n          kubernetes.io/metadata.name: kube-system\n      podSelector:\n        matchLabels:\n          k8s-app: kube-dns\n    ports:\n    - protocol: UDP\n      port: 53\n```",
      "options": [
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: deny-all-except-dns\nspec:\n  endpointSelector: {}\n  egress:\n  - toEndpoints:\n    - matchLabels:\n        k8s-app: kube-dns\n        io.kubernetes.pod.namespace: kube-system\n    toPorts:\n    - ports:\n      - port: \"53\"\n        protocol: UDP\n```",
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: deny-all-except-dns\nspec:\n  endpointSelector: {}\n  egress:\n  - toServices:\n    - k8sService:\n        serviceName: kube-dns\n        namespace: kube-system\n```",
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: deny-all-except-dns\nspec:\n  endpointSelector: {}\n  egress:\n  - toEntities:\n    - \"dns\"\n```",
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: deny-all-except-dns\nspec:\n  endpointSelector: {}\n  egressDeny:\n  - toEndpoints:\n    - matchLabels:\n        k8s-app: kube-dns\n        io.kubernetes.pod.namespace: kube-system\n    toPorts:\n    - ports:\n      - port: \"53\"\n        protocol: UDP\n```"
      ],
      "answer": "A",
      "explanation": "This CiliumNetworkPolicy correctly converts the Kubernetes NetworkPolicy by using `endpointSelector: {}` to select all pods and allowing egress only to the kube-dns pods in the kube-system namespace on UDP port 53. Cilium's default behavior is to deny all traffic not explicitly allowed, so this policy effectively allows only DNS traffic."
    },
    {
      "section": "Cilium Network Policy",
      "question": "Which Cilium Network Policy feature allows restricting access to external API endpoints based on specific HTTP paths?",
      "options": [
        "Layer 7 protocol visibility",
        "Identity-based security",
        "DNS-based filtering with HTTP path awareness",
        "External entity matching"
      ],
      "answer": "A",
      "explanation": "Cilium's Layer 7 protocol visibility feature allows restricting access to external API endpoints based on specific HTTP paths. This capability enables fine-grained control over which API endpoints can be accessed, even for services outside the cluster."
    },
    {
      "section": "Cilium Network Policy",
      "question": "In a CiliumNetworkPolicy, how do you refer to pods from another cluster in a ClusterMesh setup?",
      "options": [
        "Use the `fromCluster` field",
        "Use the `io.kubernetes.pod.namespace` label",
        "Use the `io.cilium.k8s.policy.cluster` label",
        "Use the `toClusterEndpoints` field"
      ],
      "answer": "C",
      "explanation": "In a ClusterMesh setup, you can refer to pods from another cluster in a CiliumNetworkPolicy by using the `io.cilium.k8s.policy.cluster` label, which identifies the cluster where the pods are running. This allows for cross-cluster policies in a multi-cluster environment."
    },
    {
      "section": "Cilium Network Policy",
      "question": "What happens if you have a CiliumNetworkPolicy with both ingress and egress rules, but do not specify policyTypes?",
      "options": [
        "The policy applies only ingress rules by default",
        "The policy applies both ingress and egress rules",
        "The policy will be rejected as invalid",
        "The policy applies only egress rules by default"
      ],
      "answer": "B",
      "explanation": "If a CiliumNetworkPolicy includes both ingress and egress rules but does not specify policyTypes, it applies both the ingress and egress rules. The behavior is similar to Kubernetes NetworkPolicy, where the presence of ingress/egress rules implicitly enables those policy types."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "Which command can be used to verify the status of Cilium's Ingress Controller implementation?",
      "options": [
        "`cilium status --ingress`",
        "`kubectl get ingresscontrollers -n kube-system`",
        "`cilium ingress list`",
        "`kubectl get pods -n kube-system -l k8s-app=cilium -o jsonpath='{.items[0].status.conditions}'`"
      ],
      "answer": "D",
      "explanation": "There is no dedicated command to check Cilium's Ingress Controller status. You would typically verify it by checking the Cilium pods themselves or examining the conditions/status of the pods. The other options are either non-existent commands or incorrect approaches."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "Which Gateway API resource defines HTTP-specific routing rules?",
      "options": [
        "`HTTPRoute`",
        "`GatewayRoute`",
        "`HTTPPolicy`",
        "`GatewayHTTPConfig`"
      ],
      "answer": "A",
      "explanation": "In the Gateway API, `HTTPRoute` is the resource that defines HTTP-specific routing rules. It specifies how HTTP traffic should be routed to backend services based on paths, headers, and other HTTP-specific attributes."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "Which of the following Gateway API configurations correctly creates a Gateway listening on port 80 for HTTP traffic?",
      "options": [
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: Gateway\nmetadata:\n  name: example-gateway\nspec:\n  gatewayClassName: cilium\n  listeners:\n  - name: http\n    protocol: HTTP\n    port: 80\n    allowedRoutes:\n      namespaces:\n        from: Same\n```",
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: Gateway\nmetadata:\n  name: example-gateway\nspec:\n  className: cilium\n  listeners:\n  - name: http\n    protocol: HTTP\n    port: 80\n    routes:\n      namespaces:\n        from: Same\n```",
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: Gateway\nmetadata:\n  name: example-gateway\nspec:\n  gatewayClassName: cilium\n  ports:\n  - name: http\n    protocol: HTTP\n    number: 80\n  routes:\n    namespaceSelector:\n      matchLabels:\n        kubernetes.io/metadata.name: default\n```",
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: GatewayClass\nmetadata:\n  name: example-gateway\nspec:\n  controllerName: io.cilium/gateway-controller\n  listeners:\n  - name: http\n    protocol: HTTP\n    port: 80\n```"
      ],
      "answer": "A",
      "explanation": "This is the correct Gateway API configuration for creating a Gateway listening on port 80 for HTTP traffic with Cilium as the controller. It includes the required fields `gatewayClassName`, `listeners` with appropriate protocol and port, and `allowedRoutes` to specify which routes can attach to this gateway."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "Which of the following correctly associates an HTTPRoute with a previously created Gateway named \"main-gateway\"?",
      "options": [
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: HTTPRoute\nmetadata:\n  name: example-route\nspec:\n  gateway: main-gateway\n  rules:\n  - matches:\n    - path: /app\n  service: backend-service\n```",
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: HTTPRoute\nmetadata:\n  name: example-route\nspec:\n  gatewayRef:\n    name: main-gateway\n  rules:\n  - matches:\n    - path:\n        value: /app\n    backendRefs:\n    - name: backend-service\n      port: 8080\n```",
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: HTTPRoute\nmetadata:\n  name: example-route\nspec:\n  parentRefs:\n  - name: main-gateway\n  rules:\n  - matches:\n    - path:\n        type: PathPrefix\n        value: /app\n    backendRefs:\n    - name: backend-service\n      port: 8080\n```",
        "```yaml\napiVersion: gateway.networking.k8s.io/v1beta1\nkind: HTTPRoute\nmetadata:\n  name: example-route\nspec:\n  selector:\n    gateway: main-gateway\n  rules:\n  - path: /app\n    backend:\n      service:\n        name: backend-service\n        port: 8080\n```"
      ],
      "answer": "C",
      "explanation": "This HTTPRoute correctly associates with the \"main-gateway\" Gateway using the `parentRefs` field. It also properly defines the path matching and the backend service to route to, following the Gateway API specification."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "Which Gateway API feature allows for traffic splitting between different backend services?",
      "options": [
        "Configuring backendRefs with different weights",
        "Using the trafficSplit field",
        "Implementing a GatewayCanary resource",
        "Setting the loadBalancer.weightedTargets field"
      ],
      "answer": "A",
      "explanation": "In the Gateway API, traffic splitting between different backend services is achieved by configuring multiple backendRefs with different weights. This allows for proportional traffic distribution, which is useful for canary deployments or A/B testing."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "How does Cilium implement the Gateway API compared to traditional Ingress resources?",
      "options": [
        "It uses the same underlying implementation with different resource types",
        "It leverages eBPF for more efficient routing and improved performance",
        "It requires sidecar proxies for Gateway API but not for Ingress",
        "It implements Gateway API as a wrapper around Ingress resources"
      ],
      "answer": "B",
      "explanation": "Cilium implements the Gateway API by leveraging eBPF for more efficient routing and improved performance compared to traditional Ingress resources. This allows for higher throughput, lower latency, and more efficient resource utilization."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "Which encryption method in Cilium preserves the original IP addresses of pods when communicating between nodes?",
      "options": [
        "VXLAN with IPsec",
        "WireGuard",
        "TLS Passthrough",
        "mTLS with Envoy"
      ],
      "answer": "B",
      "explanation": "WireGuard encryption in Cilium preserves the original IP addresses of pods when communicating between nodes. Unlike some other encryption methods that might use tunneling or encapsulation, WireGuard operates at a lower level that doesn't alter the packet's source and destination addresses."
    },
    {
      "section": "Service Mesh and Gateway API",
      "question": "Which statement about Cilium's service mesh capabilities is correct?",
      "options": [
        "Cilium requires sidecar proxies for full service mesh functionality",
        "Cilium implements service mesh features directly in the kernel using eBPF",
        "Cilium can only implement service mesh features when integrated with Istio",
        "Cilium's service mesh only works with services using HTTP protocol"
      ],
      "answer": "B",
      "explanation": "Cilium implements service mesh features directly in the kernel using eBPF, which is a key differentiator from other service mesh solutions. This sidecarless approach provides service mesh functionality with minimal overhead and better performance compared to traditional proxy-based service meshes."
    },
    {
      "section": "Network Observability",
      "question": "Which command would show all HTTP traffic with response codes in the 5xx range?",
      "options": [
        "`hubble observe --http-status 5xx`",
        "`hubble observe --protocol http --status \"5**\"`",
        "`hubble observe --type http --http-status 5`",
        "`cilium hubble --filter \"http.status >= 500 && http.status < 600\"`"
      ],
      "answer": "A",
      "explanation": "The correct command to show all HTTP traffic with response codes in the 5xx range is `hubble observe --http-status 5xx`. This filters Hubble's flow data to show only HTTP traffic with status codes from 500-599."
    },
    {
      "section": "Network Observability",
      "question": "What is the minimum set of labels that Hubble can always identify for a pod?",
      "options": [
        "app, version, component",
        "namespace, name, service account",
        "app.kubernetes.io/name, app.kubernetes.io/instance",
        "security.context, custom.labels, deployment"
      ],
      "answer": "B",
      "explanation": "At a minimum, Hubble can always identify a pod's namespace, name, and service account, as these are fundamental Kubernetes metadata that are always present. Other labels depend on what has been applied to the pod by the user."
    },
    {
      "section": "Network Observability",
      "question": "How can you search for dropped packets in a specific namespace using Hubble?",
      "options": [
        "`hubble observe --namespace myapp --show-drops`",
        "`hubble observe --namespace myapp --verdict DROPPED`",
        "`hubble observe --drops-only --namespace myapp`",
        "`hubble observe --filter \"drop && namespace=myapp\"`"
      ],
      "answer": "B",
      "explanation": "To search for dropped packets in a specific namespace, you would use `hubble observe --namespace myapp --verdict DROPPED`. This shows all traffic in the \"myapp\" namespace that was dropped for any reason."
    },
    {
      "section": "Network Observability",
      "question": "Which component is responsible for aggregating Hubble flow data from all nodes for cluster-wide visibility?",
      "options": [
        "Hubble Collector",
        "Hubble Metrics Exporter",
        "Hubble Aggregator",
        "Hubble Relay"
      ],
      "answer": "D",
      "explanation": "Hubble Relay is the component responsible for aggregating flow data from all nodes for cluster-wide visibility. It connects to the Hubble servers running on each node and provides a unified view of all flows in the cluster."
    },
    {
      "section": "Network Observability",
      "question": "When using the Hubble UI, what information is NOT shown about pod-to-pod traffic?",
      "options": [
        "The specific policies that allowed the traffic",
        "Namespace and label information",
        "HTTP methods and status codes",
        "IP addresses and ports"
      ],
      "answer": "A",
      "explanation": "Hubble UI does not show the specific policies that allowed the traffic. While it shows detailed information about traffic flows including verdict (allowed/dropped), it doesn't explicitly indicate which specific network policy rule permitted the traffic."
    },
    {
      "section": "Network Observability",
      "question": "Which Hubble feature allows integration with Prometheus for metrics collection?",
      "options": [
        "Hubble Metrics Server",
        "Hubble Observe Exporter",
        "Hubble Prometheus Endpoint",
        "Hubble Service Monitor"
      ],
      "answer": "A",
      "explanation": "Hubble Metrics Server is the feature that allows integration with Prometheus for metrics collection. It exports metrics derived from flow data in a format that Prometheus can scrape, enabling visualization and alerting based on network traffic patterns."
    },
    {
      "section": "Network Observability",
      "question": "How long are flow records typically stored in Hubble's memory buffer by default?",
      "options": [
        "Until the buffer is full, then oldest records are removed",
        "24 hours",
        "7 days",
        "Until the next Cilium agent restart"
      ],
      "answer": "A",
      "explanation": "Flow records in Hubble's memory buffer are typically stored until the buffer is full, at which point the oldest records are removed to make space for new ones. This ring buffer approach ensures that the most recent flow data is always available without unbounded memory usage."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which CNI chaining mode would you use to run Cilium with AWS VPC CNI?",
      "options": [
        "`generic-veth`",
        "`aws-cni`",
        "`amazon-vpc`",
        "`flannel`"
      ],
      "answer": "B",
      "explanation": "The correct CNI chaining mode to run Cilium with AWS VPC CNI is `aws-cni`. This configuration allows Cilium to work alongside the AWS VPC CNI, with AWS VPC CNI handling IP allocation and basic connectivity while Cilium provides advanced networking features."
    },
    {
      "section": "Installation and Configuration",
      "question": "What happens if you set `enable-endpoint-routes: true` in Cilium configuration?",
      "options": [
        "Packets are encapsulated in VXLAN for pod-to-pod communication",
        "Direct routes to each endpoint are installed in the host routing table",
        "All traffic is forced through the Cilium proxy for L7 policy enforcement",
        "Network policies are enforced at the endpoint level instead of the node level"
      ],
      "answer": "B",
      "explanation": "Setting `enable-endpoint-routes: true` in Cilium configuration causes direct routes to each endpoint to be installed in the host routing table. This can improve performance in some scenarios by bypassing the need for SNAT or tunneling."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which configuration option enables IPv6 support in Cilium?",
      "options": [
        "`--set ipv6.enabled=true`",
        "`--set enableIPv6=true`",
        "`--set ipam.operator.enableIPv6=true`",
        "`--set ipv6Stack=enabled`"
      ],
      "answer": "B",
      "explanation": "The correct configuration option to enable IPv6 support in Cilium is `--set enableIPv6=true`. This enables IPv6 addressing for pods and allows for IPv6 routing and network policies."
    },
    {
      "section": "Installation and Configuration",
      "question": "What command verifies the health of the etcd cluster used by Cilium?",
      "options": [
        "`cilium status --kvstore-connectivity`",
        "`cilium etcd status`",
        "`kubectl exec -n kube-system cilium-xxxxx -- cilium status --kvstore`",
        "`cilium health etcd`"
      ],
      "answer": "C",
      "explanation": "To verify the health of the etcd cluster used by Cilium, you would use `kubectl exec -n kube-system cilium-xxxxx -- cilium status --kvstore`. This command shows the status of the key-value store (etcd) connection from the Cilium agent's perspective."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which kube-proxy replacement mode requires the fewest prerequisites to work correctly?",
      "options": [
        "`partial`",
        "`strict`",
        "`probe`",
        "`disabled`"
      ],
      "answer": "A",
      "explanation": "The `partial` kube-proxy replacement mode requires the fewest prerequisites to work correctly. It selectively replaces only some kube-proxy functions, allowing for easier migration and fewer requirements compared to the `strict` mode which completely replaces kube-proxy functionality."
    },
    {
      "section": "Installation and Configuration",
      "question": "What should you check first if a Cilium pod is stuck in `Init:CrashLoopBackOff` state?",
      "options": [
        "Whether the required kernel modules are loaded",
        "The Cilium agent logs",
        "Network connectivity to the API server",
        "The init container logs"
      ],
      "answer": "D",
      "explanation": "If a Cilium pod is stuck in `Init:CrashLoopBackOff` state, the first thing to check is the init container logs, as the issue is with the initialization process. This will provide information about why the init container is failing, which is preventing the main container from starting."
    },
    {
      "section": "Installation and Configuration",
      "question": "Which tool can be used to validate Cilium and eBPF requirements on a node before installation?",
      "options": [
        "`cilium-preflight-check`",
        "`cilium-system-validator`",
        "`cilium-kernel-check`",
        "`cilium-sysdump`"
      ],
      "answer": "A",
      "explanation": "The `cilium-preflight-check` tool can be used to validate Cilium and eBPF requirements on a node before installation. It verifies kernel version, required features, and other prerequisites to ensure Cilium will function correctly on the node."
    },
    {
      "section": "Cluster Mesh and Multi-Cluster",
      "question": "What is required for Cilium Cluster Mesh to work properly between two clusters?",
      "options": [
        "All nodes must be in the same subnet",
        "Pod CIDR ranges must not overlap between clusters",
        "Both clusters must run the exact same Cilium version",
        "A shared etcd cluster between the environments"
      ],
      "answer": "B",
      "explanation": "For Cilium Cluster Mesh to work properly between two clusters, the Pod CIDR ranges must not overlap between clusters. This ensures that each pod has a unique IP address across the entire mesh, preventing routing conflicts."
    },
    {
      "section": "Cluster Mesh and Multi-Cluster",
      "question": "How does Cilium Cluster Mesh synchronize service information between clusters?",
      "options": [
        "Using Kubernetes federation APIs",
        "Through a shared etcd key-value store",
        "Via an HTTPS API implemented by Cilium agents",
        "Through the Kubernetes API server in each cluster"
      ],
      "answer": "B",
      "explanation": "Cilium Cluster Mesh synchronizes service information between clusters through a shared etcd key-value store. This central repository allows all clusters to access service, endpoint, and identity information from other clusters in the mesh."
    },
    {
      "section": "Cluster Mesh and Multi-Cluster",
      "question": "Which statement about global services in Cilium Cluster Mesh is true?",
      "options": [
        "All services in a cluster are automatically global",
        "Services must be annotated to be accessible globally",
        "Only services of type LoadBalancer can be global",
        "Global services require special DNS configuration"
      ],
      "answer": "B",
      "explanation": "In Cilium Cluster Mesh, services must be explicitly annotated with `io.cilium/global-service: \"true\"` to be accessible globally across the mesh. This opt-in approach allows control over which services are exposed across cluster boundaries."
    },
    {
      "section": "Cluster Mesh and Multi-Cluster",
      "question": "What's the purpose of the Cluster Mesh API Server component?",
      "options": [
        "To authenticate requests between clusters",
        "To aggregate metrics from multiple clusters",
        "To share service, endpoint, and identity information between clusters",
        "To synchronize network policy enforcement"
      ],
      "answer": "C",
      "explanation": "The purpose of the Cluster Mesh API Server component is to share service, endpoint, and identity information between clusters. It acts as a broker for this information, making it available to Cilium agents across the mesh."
    },
    {
      "section": "Cluster Mesh and Multi-Cluster",
      "question": "In a Cluster Mesh setup, what's the maximum recommended number of clusters that can be connected?",
      "options": [
        "There is no practical limit",
        "255 clusters",
        "100 clusters",
        "5 clusters"
      ],
      "answer": "A",
      "explanation": "In a Cluster Mesh setup, there is no practical limit to the number of clusters that can be connected. While there are scaling considerations, Cilium's architecture allows for large numbers of connected clusters without hard limits."
    },
    {
      "section": "Cluster Mesh and Multi-Cluster",
      "question": "How does Cilium handle pod identity across clusters in a Cluster Mesh?",
      "options": [
        "Each cluster maintains its own identity namespace",
        "Identities with the same labels are synchronized across clusters",
        "All pods get new global identities when Cluster Mesh is enabled",
        "Identity is based on cluster name and namespace, not labels"
      ],
      "answer": "B",
      "explanation": "Cilium handles pod identity across clusters in a Cluster Mesh by synchronizing identities with the same labels across clusters. This ensures consistent identity-based security policies regardless of which cluster a pod is running in."
    },
    {
      "section": "eBPF and Advanced Networking",
      "question": "Which Linux capability is required for the Cilium agent to load eBPF programs?",
      "options": [
        "CAP_SYS_ADMIN",
        "CAP_NET_ADMIN",
        "CAP_BPF",
        "CAP_SYS_MODULE"
      ],
      "answer": "B",
      "explanation": "The `CAP_NET_ADMIN` Linux capability is required for the Cilium agent to load eBPF programs related to networking. This capability allows Cilium to configure network interfaces, routing tables, and load the necessary eBPF programs into the kernel."
    },
    {
      "section": "eBPF and Advanced Networking",
      "question": "How does eBPF provide better performance compared to iptables for network policy enforcement?",
      "options": [
        "By optimizing rule ordering automatically",
        "By using efficient map lookups instead of sequential rule evaluation",
        "By offloading processing to specialized hardware",
        "By caching policy decisions in user space"
      ],
      "answer": "B",
      "explanation": "eBPF provides better performance compared to iptables for network policy enforcement by using efficient map lookups instead of sequential rule evaluation. While iptables must evaluate rules in sequence (O(n) complexity), eBPF can use hash maps or other optimized data structures for O(1) or O(log n) lookups."
    },
    {
      "section": "eBPF and Advanced Networking",
      "question": "Which eBPF hook point does Cilium use for implementing transparent encryption?",
      "options": [
        "tc egress",
        "XDP",
        "Socket",
        "cgroup"
      ],
      "answer": "A",
      "explanation": "Cilium uses the tc (Traffic Control) egress hook point for implementing transparent encryption. This hook allows Cilium to intercept and encrypt outgoing packets before they leave the node, and to decrypt incoming packets."
    },
    {
      "section": "eBPF and Advanced Networking",
      "question": "What feature does Cilium's eBPF implementation allow that traditional CNI solutions cannot provide?",
      "options": [
        "Basic IP address management",
        "Pod-to-pod connectivity",
        "Protocol-aware security policies",
        "NodePort service implementation"
      ],
      "answer": "C",
      "explanation": "Cilium's eBPF implementation allows protocol-aware security policies, which traditional CNI solutions cannot provide. This enables filtering based on application-layer information like HTTP methods, paths, or other protocol-specific attributes."
    },
    {
      "section": "BGP and External Networking",
      "question": "Which of the following correctly configures a BGP peering in Cilium?",
      "options": [
        "```yaml\napiVersion: cilium.io/v1\nkind: BGPPeering\nmetadata:\n  name: router-peering\nspec:\n  localASN: 65001\n  remoteASN: 65000\n  remoteAddress: 192.168.1.1\n```",
        "```yaml\napiVersion: cilium.io/v2alpha1\nkind: CiliumBGPPeeringPolicy\nmetadata:\n  name: router-peering\nspec:\n  virtualRouters:\n  - localASN: 65001\n    neighbors:\n    - peerAddress: 192.168.1.1\n      peerASN: 65000\n```",
        "```yaml\napiVersion: cilium.io/v2\nkind: CiliumBGPConfig\nmetadata:\n  name: router-peering\nspec:\n  localASN: 65001\n  peers:\n  - peerAddress: 192.168.1.1\n    peerASN: 65000\n```",
        "```yaml\napiVersion: projectcalico.org/v3\nkind: BGPPeer\nmetadata:\n  name: router-peering\nspec:\n  asNumber: 65000\n  peerIP: 192.168.1.1\n  localASN: 65001\n```"
      ],
      "answer": "B",
      "explanation": "This is the correct resource for configuring BGP peering in Cilium. The `CiliumBGPPeeringPolicy` resource with `virtualRouters` and `neighbors` sections defines the BGP peering relationships between Cilium and external routers."
    },
    {
      "section": "BGP and External Networking",
      "question": "How can you advertise a Kubernetes Service via BGP using Cilium?",
      "options": [
        "Add an annotation to the Service and enable BGP service advertisement in the CiliumBGPPeeringPolicy",
        "Create a CiliumBGPServiceAdvertisement resource pointing to the Service",
        "Configure the Service with type: LoadBalancer and set the loadBalancerClass to cilium/bgp",
        "Services of type ClusterIP cannot be advertised via BGP"
      ],
      "answer": "A",
      "explanation": "To advertise a Kubernetes Service via BGP using Cilium, you add an annotation to the Service (typically `service.cilium.io/global: \"true\"`) and enable service advertisement in the CiliumBGPPeeringPolicy through the `serviceSelector` field."
    },
    {
      "section": "BGP and External Networking",
      "question": "What's the difference between using direct routing and BGP for pod networking in Cilium?",
      "options": [
        "Direct routing only works within a single subnet, while BGP works across subnets",
        "Direct routing requires manual route configuration, while BGP automates route distribution",
        "Direct routing supports only IPv4, while BGP supports both IPv4 and IPv6",
        "Direct routing provides higher performance, while BGP offers more flexibility"
      ],
      "answer": "B",
      "explanation": "The key difference between using direct routing and BGP for pod networking in Cilium is that direct routing typically requires manual route configuration in external routers, while BGP automates route distribution by dynamically advertising pod CIDR blocks to external routers."
    },
    {
      "section": "BGP and External Networking",
      "question": "Which command can be used to verify that Cilium is advertising routes via BGP?",
      "options": [
        "`cilium status bgp`",
        "`cilium bgp routes`",
        "`kubectl get bgpadvertisements`",
        "`cilium bgp advertisements list`"
      ],
      "answer": "B",
      "explanation": "The command `cilium bgp routes` can be used to verify that Cilium is advertising routes via BGP. This shows the routes that are being advertised to BGP peers, allowing you to confirm that the expected CIDRs and service IPs are being properly advertised. You may now review your answers and check your understanding using the explanations provided. This practice exam covers the core competencies required for the Cilium Certified Associate exam."
    }
  ]
});
