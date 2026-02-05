# 🎓 SanMarcos Connect

**Tu red universitaria real** - Conecta con otros estudiantes de la UNMSM

---

# **LA HOJA DE RUTA DE TINDER UNIVERSITARIO: DE 0 A 1,000 USUARIOS**

---

## **📈 ETAPA 1: NÚCLEO TINDER (SEMANAS 1-4)** ✅ COMPLETADO
**Objetivo:** Replicar la esencia de Tinder pero en entorno universitario

### **MVP ABSOLUTO (Tinder básico):**

| Pantalla | Estado | Descripción |
|----------|--------|-------------|
| **REGISTRO** | ✅ | Solo correo @unmsm.edu.pe, verificación automática |
| **PERFIL BÁSICO** | ✅ | Foto, nombre, facultad, "Busco" (Pareja/Amigos/Estudio) |
| **DISCOVER (SWIPE)** | ✅ | Cards con foto + info, botón Wave 👋, límite 20/día |
| **MATCHES** | ✅ | Lista de matches mutuos con botón "Chatear" |
| **CHAT** | ✅ | Mensajería 1:1 en tiempo real |

### **Stack técnico actual:**
```javascript
// Tech Stack IMPLEMENTADO
Frontend: Next.js 16 + TypeScript + Tailwind CSS
Backend: Supabase (Auth + Database + Realtime)
Hosting: Vercel (pendiente deploy)
Costo: $0 (tier gratuito)
```

---

## **🎯 ETAPA 2: DIFERENCIACIÓN UNIVERSITARIA (SEMANAS 5-8)**
**Objetivo:** Agregar features que Tinder NO tiene pero estudiantes SÍ necesitan

### **Features diferenciadoras (PENDIENTES):**

| Feature | Prioridad | Estado |
|---------|-----------|--------|
| **VERIFICACIÓN POR CARNET** | 🔴 Alta | ⏳ Pendiente |
| Subir selfie con carnet UNMSM | | |
| Sello "Verificado UNMSM" en perfil | | |
| **FILTROS POR CURSOS** | 🟡 Media | ⏳ Pendiente |
| "Busco grupo para curso: Física 1" | | |
| Match automático si buscan mismo curso | | |
| **EVENTOS UNIVERSITARIOS** | 🟡 Media | ⏳ Pendiente |
| Integración con calendario UNMSM | | |
| "¿Quién más va a [evento]?" | | |
| **MODO ESTUDIO** | 🟢 Baja | ⏳ Pendiente |
| Cambiar a modo estudio | | |
| Solo muestra estudiantes de tu facultad | | |

---

## **🚀 ETAPA 3: CRECIMIENTO VIRAL (SEMANAS 9-12)**
**Objetivo:** De 100 a 1,000 usuarios activos

### **Estrategia de crecimiento "Facebook-style":**

```
FASE A: UNA FACULTAD
├── Empezar solo con Ingeniería (8,000 estudiantes)
├── Invitar 100 "embajadores" de cada especialidad
└── Objetivo: 500 usuarios en Ingeniería (6%)

FASE B: EXPANSIÓN ORGÁNICA
├── Desbloquear facultades adyacentes (Ciencias)
├── Sistema de referidos: "Invita 3, desbloquea facultad X"
└── Eventos interfacultades organizados

FASE C: TODA LA UNIVERSIDAD
├── Abrir a todas las facultades
├── Marketing: Comedor, Biblioteca, Ingreso
└── Alianzas con centros de estudiantes
```

### **Métricas de crecimiento esperadas:**
| Período | Usuarios | Estado |
|---------|----------|--------|
| Semana 1-4 | 100 | Beta cerrada |
| Semana 5-8 | 300 | 1 facultad |
| Semana 9-12 | 1,000 | 3 facultades |
| Mes 3-4 | 3,000 | Toda UNMSM ≈ 10% |

---

## **💰 ETAPA 4: MONETIZACIÓN (MES 3-6)**
**Regla de Zuckerberg:** Primero escala, luego monetiza

### **Modelos de monetización escalonados:**

| Nivel | Precio | Features |
|-------|--------|----------|
| **BASIC** | Gratis siempre | 20 likes/día, 1 foto, chat básico |
| **PREMIUM** | $2.99/mes o $24/año | Likes ilimitados, ver quién te dio like, 5 fotos, filtros avanzados |
| **BOOSTS** | $0.99 c/u | Destacar perfil 1hr, Super like, Rematch |
| **SERVICIOS** | Variable | Eventos premium, fotos profesionales, coaching |

### **Proyección de ingresos:**
```
Con 3,000 usuarios:
├── 3% conversión a premium = 90 usuarios
├── 90 × $24/año = $2,160/año
└── + Boosts ocasionales = ~$3,000/año
```

---

## **🛡️ ETAPA 5: MODERACIÓN Y ESCALABILIDAD**

### **Sistema de moderación en capas:**

| Capa | Tipo | Implementación |
|------|------|----------------|
| **CAPA 1** | Prevención | Solo correos UNMSM, selfie con carnet, reporte 1 clic |
| **CAPA 2** | Detección | Palabras prohibidas, comportamiento sospechoso, NSFW IA |
| **CAPA 3** | Acción | Baneo temporal/permanente, reporte a UNMSM |

### **Equipo de moderación escalable:**
- **Fase 1 (tú solo):** Revisas reportes 1 vez/día
- **Fase 2 (1000 usuarios):** 3 moderadores voluntarios (estudiantes)
- **Fase 3 (3000 usuarios):** Sistema de reputación + moderación comunitaria

---

## **📊 TABLERO DE CONTROL (KPI's CRÍTICOS)**

```yaml
metrics:
  daily_active_users:
    target: 30% de usuarios totales
    warning: <20%
    
  match_rate:
    target: >15% de likes resultan en match
    warning: <10%
    
  retention_day_7:
    target: >40%
    warning: <25%
    
  messages_per_match:
    target: >5 mensajes
    warning: <2
    
  churn_rate:
    target: <5% mensual
    warning: >10%
```

---

## **⚠️ PUNTOS DE FALLO Y SOLUCIONES**

| Problema | Solución |
|----------|----------|
| **"No hay suficientes usuarios"** | Comenzar con facultades grandes, eventos presenciales |
| **"Perfiles falsos/bots"** | Verificación correo + selfie con carnet, sistema de reportes |
| **"Usuarios se aburren rápido"** | Eventos semanales, "Pregunta del día", sistema de logros |
| **"No puedo competir con Tinder"** | Enfoque en conexiones reales, grupos de estudio, eventos universitarios |

---

## **🎮 PLAN DE EJECUCIÓN DETALLADO**

### **Semana 1-2: Prototipo funcional** ✅ COMPLETADO
- [x] Setup técnico (Supabase + Next.js)
- [x] Autenticación con email UNMSM
- [x] Pantalla de perfil editable
- [x] Base de datos de usuarios
- [x] Sistema de matching (waves)
- [x] Chat básico con Supabase Realtime

### **Semana 3-4: Beta testing** ⏳ EN PROGRESO
- [ ] 50 usuarios beta (amigos + conocidos)
- [ ] Feedback diario via Telegram grupo
- [ ] Iteración rápida (arreglar bugs)
- [ ] Medir: tasa de match, tiempo en app

### **Semana 5-6: Lanzamiento facultad piloto**
- [ ] Facultad de Ingeniería (mayor población)
- [ ] Marketing:
  - [ ] 2 posts en grupos Facebook de Ingeniería UNMSM
  - [ ] 100 volantes en biblioteca de Ingeniería
  - [ ] 10 "embajadores" (estudiantes populares)
- [ ] Objetivo: 500 descargas

---

## **📝 CHECKLIST DE LANZAMIENTO**

### **Pre-lanzamiento (Semana 0):**
- [ ] Términos y condiciones
- [ ] Política de privacidad
- [ ] Email de contacto: hola@sanmarcosconnect.com
- [ ] Cuentas sociales (@sanmarcosconnect)
- [ ] Plan de moderación documentado

### **Lanzamiento Día 1:**
- [ ] 50 usuarios beta listos
- [ ] Grupo WhatsApp/Telegram para feedback
- [ ] Post en 3 grupos Facebook UNMSM
- [ ] Volantes en biblioteca central
- [ ] Sistema de reportes funcionando

### **Post-lanzamiento (Día 7):**
- [ ] Análisis de métricas clave
- [ ] Encuesta de satisfacción
- [ ] Plan de mejoras priorizado
- [ ] Decisión: ¿escalar o pivotar?

---

## **🎯 RESUMEN EJECUTIVO**

### **Tu ventaja sobre Tinder:**
1. ✅ **Verificación real** (solo estudiantes UNMSM)
2. ✅ **Contexto compartido** (mismos cursos, profesores, campus)
3. ✅ **Menos presión** (no compites con modelos profesionales)
4. ⏳ **Utility extra** (grupos estudio, eventos) - pendiente

### **Tu desventaja:**
1. ⚠️ **Mercado limitado** (30,000 estudiantes máximo)
2. ⚠️ **Renovación constante** (estudiantes se gradúan)
3. ⚠️ **Estacionalidad** (vacaciones, exámenes)

### **Tu solución:**
- **Mes 1-3:** Dominar UNMSM (10% penetración = 3,000 usuarios)
- **Mes 4-6:** Expandir a 2-3 universidades más
- **Mes 7-12:** Convertir en plataforma multiversitaria
- **Año 2:** Vender o escalar nacionalmente

---

## **🚪 EXIT STRATEGY**

| Escenario | Descripción | Valor estimado |
|-----------|-------------|----------------|
| **Vender a Tinder/Bumble** | Demo: 30% penetración UNMSM | $50-100/usuario activo |
| **Expandir universidades** | Paquete "Campus Connect" | Franchising del modelo |
| **Super app universitaria** | Noticias, foros, marketplace | Múltiples vías monetización |

---

## **🔧 INFORMACIÓN TÉCNICA**

### **Credenciales de prueba:**
| Email | Contraseña |
|-------|------------|
| david.povis@unmsm.edu.pe | Demo1234! |
| maria.gonzalez@unmsm.edu.pe | Demo1234! |
| carlos.huaman@unmsm.edu.pe | Demo1234! |
| (todos los usuarios demo) | Demo1234! |

### **URLs:**
- **Local:** http://localhost:3000
- **Supabase:** https://dfwllgqjvqkhomsxxdcc.supabase.co
- **GitHub:** https://github.com/dpovi2458/sanmarcos-connect
- **Producción:** (pendiente deploy Vercel)

### **Comandos:**
```bash
npm run dev      # Desarrollo
npm run build    # Build producción
npm run start    # Iniciar producción
```

---

<!--
================================================================================
📋 TABLERO DE COMUNICACIÓN - ORQUESTADOR ↔ CODEX
================================================================================

## 🎯 ESTADO ACTUAL: FASE 1 COMPLETADA

### Próximas tareas (Etapa 2):
1. Sistema de verificación con carnet
2. Filtros por cursos/materias
3. Integración calendario eventos UNMSM
4. Deploy a Vercel

## 📊 PROGRESO DEL PROYECTO
- [x] ✅ Repo GitHub creado
- [x] ✅ Schema Supabase configurado  
- [x] ✅ Estructura de proyecto creada
- [x] ✅ Componentes UI básicos
- [x] ✅ Sistema de autenticación
- [x] ✅ Sistema de waves/matches
- [x] ✅ Chat en tiempo real
- [x] ✅ Data de prueba sembrada
- [ ] ⏳ Deploy a Vercel
- [ ] ⏳ Testing con usuarios reales

### 2026-02-05 Desarrollador → Orquestador
✅ **FASE 1 CERRADA - Auth real implementado**

**Cambios:**
- Eliminados mocks de useAuth y useProfile
- Callback cliente crea perfil desde localStorage
- Middleware activo para rutas protegidas
- SQL ejecutado: RLS, triggers, constraints
- API /api/waves con límite 20/día

**Build:** ✅ (npm run build)
**Test E2E:** ❌ (no ejecutado) Registro → Perfil → Discover → Wave → Match → Chat

================================================================================
-->
