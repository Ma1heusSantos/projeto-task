<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\TaskImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class TaskController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:api');
    }

    /**
     * Listar todas as tarefas do usuário autenticado
     */
    public function index()
    {
        $tasks = Task::where('user_id', auth()->id())
            ->with(['user:id,name,email', 'images'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $tasks
        ]);
    }

    /**
     * Criar uma nova tarefa
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'status' => 'nullable|in:todo,progress,done,test',
            'images' => 'nullable|array',
            'images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Erro de validação',
                'errors' => $validator->errors()
            ], 422);
        }

        $task = Task::create([
            'title' => $request->title,
            'description' => $request->description,
            'user_id' => auth()->id(),
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'status' => $request->status ?? 'todo',
        ]);

        // Salvar imagens se houver
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $path = $image->store('tasks', 'public');
                TaskImage::create([
                    'task_id' => $task->id,
                    'image_path' => $path,
                ]);
            }
        }

        $task->load(['user:id,name,email', 'images']);

        return response()->json([
            'success' => true,
            'message' => 'Tarefa criada com sucesso',
            'data' => $task
        ], 201);
    }

    /**
     * Exibir uma tarefa específica
     */
    public function show($id)
    {
        $task = Task::where('user_id', auth()->id())
            ->with(['user:id,name,email', 'images'])
            ->find($id);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Tarefa não encontrada'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $task
        ]);
    }

    /**
     * Atualizar uma tarefa
     */
    public function update(Request $request, $id)
    {
        $task = Task::where('user_id', auth()->id())->find($id);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Tarefa não encontrada'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'status' => 'nullable|in:todo,progress,done,test',
            'images' => 'nullable|array',
            'images.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Erro de validação',
                'errors' => $validator->errors()
            ], 422);
        }

        $task->update($request->only([
            'title',
            'description',
            'start_date',
            'end_date',
            'status',
        ]));

        // Adicionar novas imagens se houver
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $path = $image->store('tasks', 'public');
                TaskImage::create([
                    'task_id' => $task->id,
                    'image_path' => $path,
                ]);
            }
        }

        $task->load(['user:id,name,email', 'images']);

        return response()->json([
            'success' => true,
            'message' => 'Tarefa atualizada com sucesso',
            'data' => $task
        ]);
    }

    /**
     * Atualizar apenas o status (útil para drag and drop)
     */
    public function updateStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:todo,progress,done,test',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Erro de validação',
                'errors' => $validator->errors()
            ], 422);
        }

        $task = Task::where('user_id', auth()->id())
            ->where('id', $id)
            ->first();

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Tarefa não encontrada'
            ], 404);
        }

        $task->update([
            'status' => $request->status
        ]);

        $task->load(['user:id,name,email', 'images']);

        return response()->json([
            'success' => true,
            'message' => 'Status atualizado com sucesso',
            'data' => $task
        ]);
    }


    /**
     * Deletar uma tarefa
     */
    public function destroy($id)
    {
        $task = Task::where('user_id', auth()->id())->find($id);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Tarefa não encontrada'
            ], 404);
        }

        // Deletar imagens do storage
        foreach ($task->images as $image) {
            Storage::disk('public')->delete($image->image_path);
        }

        $task->delete();

        return response()->json([
            'success' => true,
            'message' => 'Tarefa deletada com sucesso'
        ]);
    }

    /**
     * Deletar uma imagem específica
     */
    public function deleteImage($taskId, $imageId)
    {
        $task = Task::where('user_id', auth()->id())->find($taskId);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Tarefa não encontrada'
            ], 404);
        }

        $image = TaskImage::where('task_id', $taskId)->find($imageId);

        if (!$image) {
            return response()->json([
                'success' => false,
                'message' => 'Imagem não encontrada'
            ], 404);
        }

        Storage::disk('public')->delete($image->image_path);
        $image->delete();

        return response()->json([
            'success' => true,
            'message' => 'Imagem deletada com sucesso'
        ]);
    }
}
