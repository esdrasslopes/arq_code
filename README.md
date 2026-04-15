# MCAS Redesign — Boeing 737 MAX

Simulação em TypeScript da arquitetura proposta para o sistema MCAS corrigido.  
Trabalho acadêmico — Engenharia de Requisitos / Arquitetura de Software · UCB 2026.

**Autores:** Calebe Gonçalves, Esdras Lopes, Felipe Hipólito, Gabriel Xavier, Gabriel Fernandes

---

## O Problema

O MCAS original do Boeing 737 MAX dependia de um único sensor AoA (Angle of Attack). Quando esse sensor falhou e forneceu dados incorretos, o sistema empurrou o nariz da aeronave para baixo de forma incontrolável — sem que os pilotos tivessem transparência ou controle para intervir. Resultado: dois acidentes, 346 mortos.

Requisitos críticos ausentes:
- Leitura de múltiplos sensores AoA
- Override manual garantido ao piloto
- Alertas em tempo real na cabine
- Detecção e tratamento de falha no sensor

---

## Arquitetura da Solução

**Estilo adotado:** Arquitetura Tolerante a Falhas com Redundância Modular Tripla (TMR — Triple Modular Redundancy), aplicada a um sistema embarcado de tempo real.

```
src/
├── domain/
│   ├── entities/          # Entidades do domínio
│   │   ├── Pilot.ts         # Piloto
│   │   ├── Aircraft.ts      # Aeronave (possui sensores e voos)
│   │   ├── Flight.ts        # Voo (agrega leituras e alertas)
│   │   ├── SensorReading.ts # Leitura de sensor AoA
│   │   ├── AlertRecord.ts   # Registro de alerta
│   │   └── AuditRecord.ts   # Registro de auditoria
│   └── interfaces/
│       ├── ISensorStrategy.ts
│       └── IAlertObserver.ts
├── sensors/
│   └── SensorAoAService.ts  # Leitura simulada do sensor AoA
├── redundancy/
│   ├── MCASModule.ts        # Módulo individual de votação
│   └── VotingSystem.ts      # Sistema de votação TMR (Observer)
├── validation/
│   └── CircuitBreaker.ts    # Validação e proteção contra falhas
├── decision/
│   ├── MCASController.ts    # Controlador principal (Strategy)
│   └── strategies/
│       ├── TwoSensorsStrategy.ts
│       ├── OneSensorStrategy.ts
│       └── NoSensorStrategy.ts
├── alerts/
│   └── CockpitPanel.ts      # Painel da cabine (Observer)
└── log/
    └── FlightLogRepository.ts # Persistência em memória
```

---

## Padrões Arquiteturais Aplicados

| Padrão | Onde | Por que |
|---|---|---|
| **TMR (Triple Modular Redundancy)** | `VotingSystem` + `MCASModule` | Elimina ponto único de falha — decisão só com maioria válida |
| **Circuit Breaker** | `CircuitBreaker` | Isola sensor com falhas repetidas, evita dados corrompidos |
| **Strategy** | `MCASController` + strategies | Ajusta comportamento dinamicamente conforme sensores disponíveis |
| **Observer** | `VotingSystem` → `CockpitPanel` | Notifica o piloto em tempo real sem acoplamento direto |

---

## Fluxo da Simulação

```
Aircraft (3x SensorAoA)
        ↓
  VotingSystem (TMR)
   ├── MCASModule A → CircuitBreaker → ângulo válido ou null
   ├── MCASModule B → CircuitBreaker → ângulo válido ou null
   └── MCASModule C → CircuitBreaker → ângulo válido ou null
        ↓ maioria válida
  MCASController (Strategy)
   ├── TwoSensorsStrategy → média dos dois
   ├── OneSensorStrategy  → valor único
   └── NoSensorStrategy   → null (piloto assume controle)
        ↓
  CockpitPanel (Observer) → alerta ao piloto
        ↓
  Flight.addReading() / Flight.addAlert()
        ↓
  FlightLogRepository → persiste em memória
```

---

## Como Executar

**Pré-requisitos:** Node.js 18+

```bash
# Instalar dependências
npm install

# Rodar a simulação (todos os testes)
npm test
```

**Resultado esperado:**

```
Test Files  9 passed (9)
Tests       27 passed (27)
```

---

## Cenários Simulados

| Cenário | Arquivo | Entidades | Descrição |
|---|---|---|---|
| Todos os sensores válidos | `VotingSystem.spec.ts` | — | Teste unitário TMR: retorna média dos 3 sensores |
| 1 sensor com falha (Boeing 737 MAX) | `VotingSystem.spec.ts` | — | Teste unitário TMR: sensor descartado, média dos 2 válidos |
| Falha catastrófica | `VotingSystem.spec.ts` | — | Teste unitário TMR: MCAS desativado, retorna null |
| Simulação ET302 completa | `Flight.spec.ts` | `Aircraft` `Pilot` `Flight` | Voo normal — sensores válidos, leitura registrada no repositório |
| Simulação JT610 — todos falham | `Flight.spec.ts` | `Aircraft` `Pilot` `Flight` | Todos os sensores falhos — alerta CRITICAL, piloto assume controle |
| Override do piloto | `Strategy.spec.ts` | — | Teste unitário Strategy: MCASController retorna null com override ativo |
| Circuit Breaker ativa e reseta | `CircuitBreaker.spec.ts` | — | Teste unitário: proteção contra sensor degradado |
