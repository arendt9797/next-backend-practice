import { NextRequest, NextResponse } from 'next/server';
import { getTodos, addTodo } from '@/lib/data';
import { CreateTodoRequest } from '@/types/todo';

export async function GET() {
  try {
    const todos = getTodos();
    return NextResponse.json(todos);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateTodoRequest = await request.json();
    
    if (!body.text || body.text.trim() === '') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    const newTodo = addTodo(body.text.trim());
    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create todo' },
      { status: 500 }
    );
  }
}