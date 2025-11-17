import React from 'react';

const TodoItem = ({ todo, onDelete, onToggleComplete }) => {
  if (!todo) return null;

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg border ${
      todo.completed 
        ? 'bg-green-50 border-green-200' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center">
        <span 
          className={`mr-3 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}
        >
          {todo.text}
        </span>
        {todo.completed && (
          <span className="text-green-500 ml-2">
            ✓
          </span>
        )}
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={() => onToggleComplete(todo.id)}
          className={`px-3 py-1 rounded ${
            todo.completed 
              ? 'bg-yellow-500 hover:bg-yellow-600' 
              : 'bg-green-500 hover:bg-green-600'
          } text-white text-sm`}
        >
          {todo.completed ? 'Bekor qilish' : 'Bajarildi'}
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
        >
          O'chirish
        </button>
      </div>
    </div>
  );
};

export default TodoItem;