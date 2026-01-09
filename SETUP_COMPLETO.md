# 🎉 Setup Completo - NestJS + Argo CD + GitHub

## ✅ Estado Actual

Tu aplicación NestJS está completamente configurada con GitOps usando Argo CD!

### Recursos Desplegados:
- **GitHub Repo**: https://github.com/ezexedge/argo
- **Argo CD Application**: `nestjs-app` (Synced & Healthy)
- **Deployment**: `nestjs-app` (1 réplica)
- **Service**: `nestjs-app-service` (NodePort 30080)
- **Pod**: Running y saludable

## 🌐 Acceso a los Servicios

### 1. Tu Aplicación NestJS (LOCAL)
```bash
# Por NodePort
curl http://localhost:30080
# Output: Hello from NestJS with Argo CD!

curl http://localhost:30080/health
# Output: {"status":"ok","timestamp":"..."}
```

Abre en tu navegador: http://localhost:30080

### 2. Argo CD UI (LOCAL)
**URL**: https://localhost:8080

**Credenciales**:
- Usuario: `admin`
- Password: `WW1oaUCiDGg719AC`

**Link directo a tu app**: https://localhost:8080/applications/nestjs-app

## 📊 Ver Logs en Argo CD UI

1. Accede a https://localhost:8080
2. Login con las credenciales arriba
3. Click en la aplicación `nestjs-app`
4. Verás un diagrama con: Deployment → ReplicaSet → Pod → Service
5. **Click en el Pod** (el círculo verde)
6. En el panel derecho, click en el tab **"LOGS"**
7. ✅ Verás los logs de NestJS en tiempo real!

También puedes:
- Ver eventos del pod
- Ver el YAML del recurso
- Hacer exec dentro del pod
- Ver métricas

## 🔄 GitOps en Acción

Ahora que está conectado a GitHub, cualquier cambio que hagas se sincronizará automáticamente:

### Ejemplo 1: Cambiar el mensaje de bienvenida

1. Edita `src/app.service.ts` en GitHub
2. Cambia el mensaje de `'Hello from NestJS with Argo CD!'` a lo que quieras
3. Commit y push
4. **Espera ~30 segundos**
5. Argo CD NO sincronizará automáticamente el código (solo los manifiestos k8s)

**Para aplicar cambios de código:**
```bash
# Reconstruir la imagen
docker build -t nestjs-argo-demo:latest .

# Reiniciar el deployment
kubectl rollout restart deployment nestjs-app -n default
```

### Ejemplo 2: Cambiar número de réplicas (esto SÍ se sincroniza auto)

1. Edita `k8s/deployment.yaml` en GitHub
2. Cambia `replicas: 1` a `replicas: 3`
3. Commit y push
4. En ~30 segundos, Argo CD detectará el cambio
5. Sincronizará automáticamente
6. Verás 3 pods corriendo!

```bash
# Verificar
kubectl get pods -l app=nestjs-app
```

## 📝 Comandos Útiles

### Ver estado de la app en Argo CD
```bash
argocd app get nestjs-app
```

### Ver logs del pod
```bash
# Desde kubectl
kubectl logs -l app=nestjs-app -f

# Desde Argo CD
argocd app logs nestjs-app -f
```

### Sincronizar manualmente
```bash
# Desde CLI
argocd app sync nestjs-app

# O desde la UI: Click en "SYNC" button
```

### Ver todos los recursos de la app
```bash
kubectl get all -l app=nestjs-app
```

### Hacer cambios y aplicarlos

Si editas los archivos en `k8s/` localmente:
```bash
# Sube los cambios a GitHub
git add k8s/
git commit -m "Update manifests"
git push

# Argo CD sincronizará automáticamente en ~30 segundos
```

## 🔧 Desarrollo Local

### Modificar el código NestJS

1. Edita archivos en `src/`
2. Reconstruye la imagen:
   ```bash
   docker build -t nestjs-argo-demo:latest .
   ```
3. Reinicia el deployment:
   ```bash
   kubectl rollout restart deployment nestjs-app
   ```
4. Verifica el nuevo pod:
   ```bash
   kubectl get pods -l app=nestjs-app
   kubectl logs -l app=nestjs-app -f
   ```

### Probar cambios antes de subirlos a GitHub

```bash
# Aplica los manifiestos localmente (sin Argo CD)
kubectl apply -f k8s/

# Cuando estés satisfecho, sube a GitHub
git add .
git commit -m "Changes"
git push
```

## 🎯 Verificar que GitOps está funcionando

```bash
# Ver estado de sincronización
argocd app get nestjs-app

# Deberías ver:
# Sync Status: Synced to HEAD (commit hash)
# Health Status: Healthy
```

## 🚀 Próximos Pasos

1. **Agregar más endpoints** a tu API NestJS
2. **Configurar CI/CD** en GitHub Actions para:
   - Construir la imagen automáticamente
   - Pushear a un registry (DockerHub, ghcr.io)
   - Actualizar el tag de la imagen en k8s/deployment.yaml
3. **Agregar monitoreo** (Prometheus, Grafana)
4. **Agregar base de datos** (PostgreSQL, MongoDB)
5. **Configurar Ingress** para acceso por dominio

## 🐛 Troubleshooting

### La app no sincroniza
```bash
# Ver detalles
argocd app get nestjs-app

# Forzar sincronización
argocd app sync nestjs-app --force
```

### El pod no arranca
```bash
# Ver eventos
kubectl describe pod -l app=nestjs-app

# Ver logs
kubectl logs -l app=nestjs-app --previous
```

### Cambios en GitHub no se reflejan
```bash
# Verificar que Argo CD está leyendo el repo correcto
argocd app get nestjs-app | grep Repo

# Refrescar el repo manualmente
argocd app get nestjs-app --refresh
```

## 📚 Recursos

- **Argo CD Docs**: https://argo-cd.readthedocs.io/
- **NestJS Docs**: https://docs.nestjs.com/
- **Tu Repo**: https://github.com/ezexedge/argo
- **Argo CD UI**: https://localhost:8080/applications/nestjs-app

---

**¡Todo está corriendo localmente en tu Colima!** 🎊
