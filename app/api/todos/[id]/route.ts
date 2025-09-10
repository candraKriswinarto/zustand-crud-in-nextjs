import prisma from "@/lib/db";
import { Todo } from "@/types/todo";
import { NextRequest, NextResponse } from "next/server";

// PUT
export async function PUT(request: NextRequest, props: { params: { id: string }}) {
  const params = props.params;

  try {
  const { id } = params;
  const body = await request.json();
  const { text, completed } = body;

  const updateData: Partial<Pick<Todo, "text" | "completed">> = {};
  if(text !== undefined) updateData.text = text.trim();
  if(completed !== undefined) updateData.completed = completed

  const todo = await prisma.todo.update({
    where: { id },
    data: updateData
  });
  
  return NextResponse.json({
    success: true,
    data: todo
  })

  } catch(error) {
    console.error('Error updating todo:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update todo' },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(request: NextRequest, props: { params: { id: string }}) {
  const params = props.params;

  try {
  const { id } = params;
  await prisma.todo.delete({
    where: { id }
  });
  
  return NextResponse.json({
    success: true,
    message: 'Todo deleted successfully'
  })

  } catch(error) {
    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}

