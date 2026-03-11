import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Define the context type where params is a Promise
type Context = {
  params: Promise<{ id: string }>;
};

// GET: Fetch a single medicine by ID
export async function GET(
  req: Request,
  context: Context
) {
  try {
    // Await the params per Next.js 15+ requirements
    const { id } = await context.params;

    const product = await prisma.medicine.findUnique({
      where: { id },
    });
    
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

// PUT: Update medicine details
export async function PUT(
  req: Request,
  context: Context
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const { name, price, image, category, description, stock } = body;

    const updatedProduct = await prisma.medicine.update({
      where: { id },
      data: {
        name,
        price: parseFloat(price),
        image,
        category,
        description,
        stock: parseInt(stock),
      },
    });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

// DELETE: Remove medicine from database
export async function DELETE(
  req: Request,
  context: Context
) {
  try {
    const { id } = await context.params;

    await prisma.medicine.delete({
      where: { id },
    });
    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}