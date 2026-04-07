"use client";

import { useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, arrayMove, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// Clean Drag and Drop Item Component
function SortableExperience({ id, company }: { id: string, company: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className="bg-white p-4 mb-4 rounded-md border border-gray-200 flex justify-between items-center cursor-grab hover:border-[var(--color-brand-main)] hover:shadow-md transition-all"
    >
      <div>
        <h3 className="font-semibold text-lg text-gray-800">{company}</h3>
        <p className="text-sm text-gray-500">Drag handle to reorder</p>
      </div>
      <div className="text-gray-400 hover:text-[var(--color-brand-main)] text-2xl px-2">≡</div>
    </div>
  );
}

export default function CVBuilderPage() {
  const [experiences, setExperiences] = useState([
    { id: "1", company: "Google" },
    { id: "2", company: "Meta" },
    { id: "3", company: "Underground Startups" }
  ]);

  function handleDragEnd(event: any) {
    const { active, over } = event;
    if (active.id !== over.id) {
      setExperiences((items) => {
        const oldIndex = items.findIndex(i => i.id === active.id);
        const newIndex = items.findIndex(i => i.id === over.id);
        const newOrder = arrayMove(items, oldIndex, newIndex);
        return newOrder;
      });
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-12 text-gray-800">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Edit CV Experience</h1>
        
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={experiences} strategy={verticalListSortingStrategy}>
            {experiences.map(exp => (
              <SortableExperience key={exp.id} id={exp.id} company={exp.company} />
            ))}
          </SortableContext>
        </DndContext>
      </div>
    </main>
  );
}
