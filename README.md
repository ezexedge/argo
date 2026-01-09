# NestJS + Argo CD Demo

Aplicación básica de NestJS para desplegar en Kubernetes local con Argo CD.

## Estructura del Proyecto

```
.
├── src/                    # Código fuente de NestJS
├── k8s/                    # Manifiestos de Kubernetes
│   ├── deployment.yaml
│   └── service.yaml
├── argocd/                 # Configuración de Argo CD
│   └── application.yaml
├── Dockerfile
└── package.json
```

## Requisitos Previos

- Colima con Kubernetes habilitado
- Argo CD instalado en tu cluster

## Pasos para Levantar la Aplicación

### 1. Verificar que Colima esté corriendo con Kubernetes

```bash
colima status
kubectl cluster-info
```

### 2. Construir la Imagen Docker

Con Colima, la imagen se construye directamente en el runtime de Colima:

```bash
docker build -t nestjs-argo-demo:latest .
```

**Nota:** Con Colima no necesitas cargar la imagen manualmente, ya que Docker y Kubernetes comparten el mismo runtime. La imagen estará disponible automáticamente en el cluster.

### 3. Aplicar los Manifiestos de Kubernetes Directamente (Opcional)

Si quieres probar sin Argo CD primero:

```bash
kubectl apply -f k8s/
```

Verifica que el pod esté corriendo:
```bash
kubectl get pods
kubectl get svc
```

Accede a la aplicación:
```bash
# Usando port-forward
kubectl port-forward svc/nestjs-app-service 3000:3000

# O accede directamente al NodePort
curl http://localhost:30080
```

### 4. Desplegar con Argo CD

Primero, asegúrate de que Argo CD esté instalado y corriendo:

```bash
kubectl get pods -n argocd
```

Aplica la aplicación de Argo CD:

```bash
kubectl apply -f argocd/application.yaml
```

### 5. Ver la Aplicación en Argo CD UI

Accede a la interfaz de Argo CD:

```bash
kubectl port-forward svc/argocd-server -n argocd 8080:443
```

Luego abre en tu navegador: https://localhost:8080

**Credenciales por defecto:**
- Usuario: `admin`
- Password: Obtenerlo con:
  ```bash
  kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d
  ```

### 6. Sincronizar la Aplicación

En la UI de Argo CD:
1. Verás la aplicación `nestjs-app`
2. Click en "Sync" para desplegar
3. Observa cómo se crean los recursos (Deployment, Service, Pod)

## Endpoints de la Aplicación

- `GET /` - Mensaje de bienvenida
- `GET /health` - Health check

## Acceder a la Aplicación

Una vez desplegada, puedes acceder mediante:

```bash
# Port-forward directo
kubectl port-forward svc/nestjs-app-service 3000:3000

# O usar el NodePort (puerto 30080)
curl http://localhost:30080
```

## Desarrollo Local

Si quieres desarrollar localmente:

```bash
npm install
npm run start:dev
```

La aplicación estará disponible en http://localhost:3000

## Notas Importantes

- La imagen usa `imagePullPolicy: Never` para usar imágenes locales
- El Service usa `NodePort` para facilitar el acceso local
- Argo CD está configurado con `syncPolicy.automated` para sincronización automática
- El manifest de Argo CD usa `file://` como fuente local (necesitarás ajustar esto si quieres usar un repositorio Git)

## Próximos Pasos

Para un setup más robusto:
1. Sube el código a un repositorio Git
2. Actualiza `argocd/application.yaml` con la URL de tu repositorio
3. Configura un registry de imágenes (DockerHub, etc.)
4. Actualiza el Deployment para usar la imagen del registry
