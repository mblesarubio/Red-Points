import React from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import SlidePreview from './SlidePreview';
import { BRAND_COLORS, BRAND_FONTS } from '../brandConfig';

function SortableSlide({ slide, index, isActive, onSelect }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: slide.id,
  });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '6px 0',
      }}>
        <span style={{
          fontSize: '11px',
          fontWeight: 600,
          color: BRAND_COLORS.textSecondary,
          minWidth: '20px',
          textAlign: 'right',
          fontFamily: BRAND_FONTS.body,
        }}>
          {index + 1}
        </span>
        <SlidePreview
          slide={slide}
          scale={0.2}
          isActive={isActive}
          onClick={() => onSelect(slide.id)}
        />
      </div>
    </div>
  );
}

export default function DeckCarousel({ slides, activeSlideId, onSelect, onReorder }) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = slides.findIndex(s => s.id === active.id);
    const newIndex = slides.findIndex(s => s.id === over.id);
    onReorder(oldIndex, newIndex);
  };

  if (slides.length === 0) {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        color: BRAND_COLORS.textSecondary,
        fontSize: '13px',
        fontFamily: BRAND_FONTS.body,
      }}>
        No slides yet. Generate a deck to get started.
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={slides.map(s => s.id)}
        strategy={verticalListSortingStrategy}
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
          padding: '12px 10px',
        }}>
          {slides.map((slide, i) => (
            <SortableSlide
              key={slide.id}
              slide={slide}
              index={i}
              isActive={slide.id === activeSlideId}
              onSelect={onSelect}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
