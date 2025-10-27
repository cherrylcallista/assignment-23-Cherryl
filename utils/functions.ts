import { notFound } from "next/navigation";

export async function getAllStudent() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error('Failed to fetch students data');

    return res.json();
}

export async function getStudent(id: string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { cache: 'no-store' }); 
    if (!res.ok) notFound();

    return await res.json();
}