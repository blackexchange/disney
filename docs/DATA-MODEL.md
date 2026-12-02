# Modelo de dados (v1)

Fonte de verdade: arquivos JSON em `content/`. Schema conceitual (validar na implementação com Zod ou JSON Schema).

## `trip.json`

```json
{
  "id": "florida-2027-family",
  "title": "Flórida Família 2027",
  "timezoneDefault": "America/New_York",
  "locale": "pt-BR",
  "currency": "USD",
  "travelers": [
    { "id": "t1", "displayName": "Adulto 1", "role": "adult" },
    { "id": "t2", "displayName": "Adulto 2", "role": "adult" },
    { "id": "t3", "displayName": "Criança", "role": "child", "ageYears": 8 }
  ],
  "dateStart": "2027-01-19",
  "dateEnd": "2027-02-05"
}
```

## `ops.json`

Sem secrets. Horários em ISO local com offset ou `localTime` + `tz`.

```json
{
  "flights": [
    {
      "id": "out",
      "label": "Ida",
      "legs": [
        {
          "from": "SSA",
          "to": "PTY",
          "departLocal": "2027-01-19T01:30:00-03:00",
          "arriveLocal": "2027-01-19T06:26:00-05:00",
          "note": "Confirmar no bilhete"
        }
      ]
    }
  ],
  "hotels": [
    {
      "id": "h-miami",
      "name": "Hotel Miami (exemplo)",
      "checkIn": "2027-01-19",
      "checkOut": "2027-01-23",
      "address": "",
      "city": "Miami"
    }
  ],
  "car": {
    "provider": "Alamo",
    "pickup": "MIA",
    "note": "Já reservado"
  },
  "reminders": [
    {
      "id": "bag-return",
      "when": "72h before return flight",
      "text": "Pré-pagar mala volta no Web Check-in Copa"
    }
  ]
}
```

## `days/YYYY-MM-DD.json`

```json
{
  "date": "2027-01-25",
  "title": "Magic Kingdom",
  "place": "Walt Disney World — MK",
  "hotelId": "h-orlando",
  "statusColor": "yellow",
  "blocks": [
    {
      "id": "morning",
      "label": "Manhã",
      "startApprox": "08:30",
      "anchors": ["Saída hotel", "Rope drop MK"]
    },
    {
      "id": "afternoon",
      "label": "Tarde",
      "startApprox": "13:00",
      "anchors": ["Área Fantasyland"]
    },
    {
      "id": "evening",
      "label": "Noite",
      "startApprox": "19:00",
      "anchors": ["Fogos se energia"]
    }
  ],
  "must": [
    {
      "id": "m1",
      "title": "Seven Dwarfs Mine Train",
      "blockId": "morning",
      "detailId": "d-mine-train"
    }
  ],
  "optional": [
    {
      "id": "o1",
      "title": "Encanto meet",
      "blockId": "afternoon"
    }
  ],
  "logistics": [
    "Estacionar / transporte",
    "Ingresso 3-day Disney"
  ],
  "energy": [
    "Snack ~11h",
    "Pausa sombra",
    "Volta hotel se exaustão"
  ],
  "costEstimateUsd": 0,
  "rainPlan": "Indoor / shows",
  "details": [
    {
      "id": "d-mine-train",
      "body": "Notas LL / altura / ordem sugerida…",
      "links": [{ "label": "Mapa", "url": "https://…" }]
    }
  ]
}
```

## Regras

- `must.length` ≤ 3 no Nível 1 (UI deve truncar/avisar no build se passar).
- `statusColor`: `green` | `yellow` | `red`.
- IDs estáveis; renomear título não quebra links internos.
- Campos privados: arquivo `content/private/*.json` (gitignored) mesclado só em build local com flag `PRIVATE=1` — opcional v1.1.

## Exemplo mínimo de dias (domínio)

Espelhar o roteiro alinhado (ajustar conforme plano vigente):

| Data | Título |
|------|--------|
| 2027-01-25 | Disney MK |
| 2027-01-27 | Disney HS |
| 2027-01-29 | Disney AK |
| 2027-01-31 | Universal P2P |
| 2027-02-01 | Folga |
| 2027-02-02 | Epic Universe |
| 2027-02-03 | Universal P2P curto |
| 2027-02-05 | Volta (voo) |
