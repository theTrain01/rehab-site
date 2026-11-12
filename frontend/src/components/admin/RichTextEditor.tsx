"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import { useEffect, useRef } from "react";
import type { Editor } from "@tiptap/react";
import {
  Bold, Italic, Underline as UnderlineIcon, List, ListOrdered,
  Heading1, Heading2, Heading3, Quote, Link as LinkIcon, Undo, Redo, Minus,
} from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  // Ref, чтобы иметь актуальную ссылку на editor внутри handlePaste
  const editorRef = useRef<Editor | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-brand-500 underline" },
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class:
          "prose prose-brand max-w-none min-h-[400px] p-4 focus:outline-none " +
          "[&_h1]:text-2xl [&_h1]:font-serif [&_h1]:text-brand-900 [&_h1]:font-bold [&_h1]:mb-3 [&_h1]:mt-4 " +
          "[&_h2]:text-xl [&_h2]:font-serif [&_h2]:text-brand-900 [&_h2]:font-bold [&_h2]:mb-3 [&_h2]:mt-4 " +
          "[&_h3]:text-lg [&_h3]:font-serif [&_h3]:text-brand-900 [&_h3]:font-bold [&_h3]:mb-2 [&_h3]:mt-3 " +
          "[&_p]:mb-3 [&_p]:leading-relaxed " +
          "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3 " +
          "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3 " +
          "[&_li]:mb-1 " +
          "[&_strong]:font-bold " +
          "[&_em]:italic " +
          "[&_a]:text-brand-500 [&_a]:underline " +
          "[&_blockquote]:border-l-4 [&_blockquote]:border-brand-300 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_blockquote]:my-3",
      },
      // ✅ Умная обработка вставки plain text
      handlePaste(view, event) {
        const text = event.clipboardData?.getData("text/plain");
        const html = event.clipboardData?.getData("text/html");

        // Если есть HTML (копировали с другого сайта / из редактора) — пусть TipTap обрабатывает как обычно
        if (html && html.trim()) return false;

        // Нет текста — ничего не делаем
        if (!text || !text.trim()) return false;

        // Преобразуем plain text в HTML и вставляем
        event.preventDefault();
        const htmlContent = convertPlainTextToHtml(text);
        const currentEditor = editorRef.current;
        if (currentEditor) {
          currentEditor.commands.insertContent(htmlContent);
          return true;
        }
        return false;
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Обновляем ref при создании/изменении редактора
  useEffect(() => {
    editorRef.current = editor;
  }, [editor]);

  // Синхронизация: если value пришёл извне и отличается
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, editor]);

  if (!editor) {
    return <div className="border rounded-lg p-4 text-gray-400">Загрузка редактора...</div>;
  }

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Введите URL:", previousUrl || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      {/* Панель инструментов */}
      <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 p-2">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive("bold")}
          title="Жирный (Ctrl+B)"
        >
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive("italic")}
          title="Курсив (Ctrl+I)"
        >
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive("underline")}
          title="Подчёркнутый (Ctrl+U)"
        >
          <UnderlineIcon size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          active={editor.isActive("heading", { level: 1 })}
          title="Заголовок 1"
        >
          <Heading1 size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive("heading", { level: 2 })}
          title="Заголовок 2"
        >
          <Heading2 size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          active={editor.isActive("heading", { level: 3 })}
          title="Заголовок 3"
        >
          <Heading3 size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
          title="Маркированный список"
        >
          <List size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive("orderedList")}
          title="Нумерованный список"
        >
          <ListOrdered size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive("blockquote")}
          title="Цитата"
        >
          <Quote size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          title="Разделитель"
        >
          <Minus size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton
          onClick={setLink}
          active={editor.isActive("link")}
          title="Вставить ссылку"
        >
          <LinkIcon size={16} />
        </ToolbarButton>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        <ToolbarButton
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Отменить"
        >
          <Undo size={16} />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Повторить"
        >
          <Redo size={16} />
        </ToolbarButton>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}

function ToolbarButton({
  children,
  onClick,
  active,
  disabled,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-2 rounded transition-colors ${
        active ? "bg-brand-500 text-white" : "text-gray-600 hover:bg-gray-200"
      } ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
    >
      {children}
    </button>
  );
}

// ---------- Вспомогательные функции для вставки plain text ----------

function convertPlainTextToHtml(text: string): string {
  // Разбиваем на блоки по пустой строке
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks
    .map((block) => {
      const lines = block
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      // Маркированный список (•, -, *)
      if (lines.length > 1 && lines.every((l) => /^[•\-*]\s+/.test(l))) {
        const items = lines.map((l) =>
          processInline(l.replace(/^[•\-*]\s+/, ""))
        );
        return `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
      }

      // Нумерованный список (1. 2. 3.) — только если 2+ строк
      if (lines.length > 1 && lines.every((l) => /^\d+[.)]\s+/.test(l))) {
        const items = lines.map((l) =>
          processInline(l.replace(/^\d+[.)]\s+/, ""))
        );
        return `<ol>${items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
      }

      // Обычный параграф (одинарные переносы — <br>)
      return `<p>${lines.map(processInline).join("<br>")}</p>`;
    })
    .join("");
}

function processInline(line: string): string {
  // 1. Экранируем HTML-спецсимволы
  const escaped = line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // 2. Автолинковка email
  return escaped.replace(
    /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/g,
    '<a href="mailto:$1">$1</a>'
  );
}