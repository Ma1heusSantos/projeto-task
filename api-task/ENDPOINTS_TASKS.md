# 📋 Endpoints de Tarefas - Resumo Rápido

Todos os endpoints requerem autenticação JWT no header:
```
Authorization: Bearer {seu_token}
```

---

## ✅ Endpoints Disponíveis

### 1. **Criar Tarefa** (POST)
```
POST http://127.0.0.1:8000/api/tasks
Content-Type: multipart/form-data
```

**Campos do formulário:**
- `title` (obrigatório) - string
- `description` (opcional) - string
- `start_date` (opcional) - date (formato: YYYY-MM-DD)
- `end_date` (opcional) - date (formato: YYYY-MM-DD)
- `status` (opcional) - enum: `todo`, `progress`, `done`, `test` (padrão: `todo`)
- `images[]` (opcional) - array de arquivos (máx 2MB cada)

**Resposta de sucesso (201):**
```json
{
  "success": true,
  "message": "Tarefa criada com sucesso",
  "data": {
    "id": 1,
    "title": "...",
    "description": "...",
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

### 2. **Listar Tarefas** (GET)
```
GET http://127.0.0.1:8000/api/tasks
```

**Resposta (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "...",
      "description": "...",
      "status": "todo",
      ...
    }
  ]
}
```

---

### 3. **Ver Tarefa Específica** (GET)
```
GET http://127.0.0.1:8000/api/tasks/{id}
```

---

### 4. **Atualizar Tarefa** (PUT/PATCH)
```
PUT/PATCH http://127.0.0.1:8000/api/tasks/{id}
Content-Type: multipart/form-data
```

**Campos (todos opcionais):**
- `title`
- `description`
- `start_date`
- `end_date`
- `status`
- `images[]` (adiciona novas imagens)

---

### 5. **Atualizar Apenas Status** (PATCH) - Para Drag and Drop
```
PATCH http://127.0.0.1:8000/api/tasks/{id}/status
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "status": "progress"
}
```

**Valores válidos:** `todo`, `progress`, `done`, `test`

---

### 6. **Deletar Tarefa** (DELETE)
```
DELETE http://127.0.0.1:8000/api/tasks/{id}
```

---

### 7. **Deletar Imagem** (DELETE)
```
DELETE http://127.0.0.1:8000/api/tasks/{taskId}/images/{imageId}
```

---

## 📝 Exemplo de Uso no Frontend

### Criar Tarefa (com FormData para imagens):

```javascript
const formData = new FormData();
formData.append('title', 'Minha Tarefa');
formData.append('description', 'Descrição da tarefa');
formData.append('start_date', '2024-01-01');
formData.append('end_date', '2024-01-31');
formData.append('status', 'todo');

// Adicionar imagens (opcional)
if (imageFiles) {
  imageFiles.forEach(file => {
    formData.append('images[]', file);
  });
}

const token = localStorage.getItem('token');

axios.post('http://127.0.0.1:8000/api/tasks', formData, {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'multipart/form-data',
  }
})
.then(response => {
  console.log('Tarefa criada:', response.data);
})
.catch(error => {
  console.error('Erro:', error);
});
```

### Atualizar Status (Drag and Drop):

```javascript
const token = localStorage.getItem('token');

axios.patch(`http://127.0.0.1:8000/api/tasks/${taskId}/status`, 
  { status: 'progress' },
  {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    }
  }
)
.then(response => {
  console.log('Status atualizado:', response.data);
});
```

---

## ⚠️ Observações Importantes

1. **Autenticação obrigatória**: Todos os endpoints precisam do token JWT
2. **FormData para criar/atualizar**: Use `multipart/form-data` quando houver imagens
3. **JSON para status**: Use `application/json` apenas para atualizar status
4. **Validação**: A API valida todos os campos e retorna erros 422 se inválidos
5. **Usuário**: Cada usuário só vê/edita suas próprias tarefas




