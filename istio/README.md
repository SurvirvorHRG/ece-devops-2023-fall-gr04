# Make a service mesh using Istio

### Prerequisites

Instructions about istio download and installation - https://istio.io/docs/setup/getting-started/

We provided two versions of the userapi application [`userapi-v2`](userapi-v2/) and [`userapi-v3`](userapi-v3/).
Version v2 & v3 just show a show a different "Hello from version [...]" message.

In this part, we didn't manage to properly deploy our application but we provide a few steps to what should be done.

## Installation and run

Deploy userapi app:

```bash
kubectl apply -f userapi.yaml
```

To check if the application is running run the following command:

```bash
kubectl get services
```

and

```bash
kubectl get pods
```

Re-run the previous command and wait until all pods report **READY 2/2** and STATUS **Running** before you go to the next step. This might take a few minutes depending on your platform.

### Open the application to outside traffic

To open the application to outside traffic we need to execute the following command:

1. To create the gateway to allow to access to our app from outside traffic:

```bash
kubectl apply -f gateway.yaml
```

![apply userapi](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/49885447/bb8aaf80-670e-4adc-8223-e4e51954b501)
![get pods   service](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/49885447/0aec8c85-6a11-4f06-8233-e5accff47329)

2. Set the direction rules
   
```bash
kubectl apply -f destination-rule-all.yaml
```


### Trafic routing

All the traffic should be directed to the version 2 of the userapi.

```bash
kubectl apply -f virtual-service-all-v2.yaml
```

### Trafic shifting
50% of the traffic should be directed to the version 2 & 3 of the userapi.

```bash
kubectl apply -f virtual-service-userapi-50.yaml
```
![apply userapi](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/assets/49885447/805382c4-684f-4da0-9694-100cdad78a98)





### Get back to the root [README](https://github.com/SurvirvorHRG/ece-devops-2023-fall-gr04/blob/master/project/README.md)
