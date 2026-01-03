# API de Tarefas - Documentação

## Endpoints

Todas as rotas requerem autenticação JWT (Bearer Token).

### Base URL
```
http://127.0.0.1:8000/api/tasks
```

---

## 1. Listar todas as tarefas do usuário

**GET** `/api/tasks`

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Tarefa exemplo",
      "description": "Descrição da tarefa",
      "user_id": 1,
      "start_date": "2024-01-01",
      "end_date": "2024-01-31",
      "status": "todo",
      "created_at": "2024-01-01T00:00:00.000000Z",
      "updated_at": "2024-01-01T00:00:00.000000Z",
      "user": {
        "id": 1,
        "name": "João Silva",
        "email": "joao@example.com"
      },
      "images": [
        {
          "id": 1,
          "task_id": 1,
          "image_path": "tasks/abc123.jpg",
          "created_at": "2024-01-01T00:00:00.000000Z",
          "updated_at": "2024-01-01T00:00:00.000000Z"
        }
      ]
    }
  ]
}
```

---

## 2. Criar uma nova tarefa

**POST** `/api/tasks`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Body (form-data):**
```
title: string (required)
description: string (optional)
start_date: date (optional, formato: YYYY-MM-DD)
end_date: date (optional, formato: YYYY-MM-DD)
status: enum (optional, valores: todo|progress|done|test, padrão: todo)
images[]: file (optional, múltiplos arquivos, max: 2MB cada)
```

**Exemplo:**
```
title: Minha primeira tarefa
description: Descrição detalhada
start_date: 2024-01-01
end_date: 2024-01-31
status: todo
images[]: [arquivo1.jpg]
images[]: [arquivo2.png]
```

**Resposta (201):**
```json
{
  "success": true,
  "message": "Tarefa criada com sucesso",
  "data": {
    "id": 1,
    "title": "Minha primeira tarefa",
    "description": "Descrição detalhada",
    "user_id": 1,
    "start_date": "2024-01-01",
    "end_date": "2024-01-31",
    "status": "todo",
    "user": {...},
    "images": [...]
  }
}
```

---

## 3. Visualizar uma tarefa específica

**GET** `/api/tasks/{id}`

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "...",
    ...
  }
}
```

---

## 4. Atualizar uma tarefa

**PUT/PATCH** `/api/tasks/{id}`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Body (form-data):** (todos os campos são opcionais)
```
title: string
description: string
start_date: date
end_date: date
status: enum (todo|progress|done|test)
images[]: file (adiciona novas imagens)
```

**Resposta (200):**
```json
{
  "success": true,
  "message": "Tarefa atualizada com sucesso",
  "data": {...}
}
```

---

## 5. Atualizar apenas o status (Drag and Drop)

**PATCH** `/api/tasks/{id}/status`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "status": "progress"
}
```

**Valores válidos:** `todo`, `progress`, `done`, `test`

**Resposta (200):**
```json
{
  "success": true,
  "message": "Status atualizado com sucesso",
  "data": {
    "id": 1,
    "status": "progress",
    ...
  }
}
```

---

## 6. Deletar uma tarefa

**DELETE** `/api/tasks/{id}`

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta (200):**
```json
{
  "success": true,
  "message": "Tarefa deletada com sucesso"
}
```

---

## 7. Deletar uma imagem específica

**DELETE** `/api/tasks/{taskId}/images/{imageId}`

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta (200):**
```json
{
  "success": true,
  "message": "Imagem deletada com sucesso"
}
```

---

## Status das Tarefas

- `todo`: A fazer
- `progress`: Em Progresso
- `done`: Concluídas
- `test`: Em Teste

---

## Acessar Imagens

As imagens são salvas em `storage/app/public/tasks/`

Para acessar uma imagem via URL:
```
http://127.0.0.1:8000/storage/tasks/nome-do-arquivo.jpg
```

---

## Observações

1. Todas as tarefas são vinculadas ao usuário autenticado
2. Um usuário só pode ver/editar/deletar suas próprias tarefas
3. O formato de data deve ser `YYYY-MM-DD` (ex: 2024-01-31)
4. Imagens devem ter no máximo 2MB cada
5. Formatos de imagem aceitos: jpeg, png, jpg, gif





