"use client";

import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import { Image as ImageExtension } from "@tiptap/extension-image";
import { Placeholder } from "@tiptap/extensions";
import { StarterKit } from "@tiptap/starter-kit";
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Underline,
  Undo2,
} from "lucide-react";
import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ImageDialog } from "./image-dialog";
import { LinkDialog } from "./link-dialog";

type Props = {
  value: string;
  onChange: (html: string) => void;
  invalid?: boolean;
};

export function RichTextEditor({ value, onChange, invalid }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
          protocols: ["http", "https", "mailto"],
        },
      }),
      ImageExtension.configure({ HTMLAttributes: { loading: "lazy" } }),
      Placeholder.configure({ placeholder: "Comece a escrever o seu artigo…" }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: "prose-essencia tiptap",
        "aria-label": "Conteúdo do artigo",
        "aria-multiline": "true",
        role: "textbox",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  return (
    <div
      className={cn(
        "rounded-xl border bg-card transition-colors focus-within:border-ring/60",
        invalid && "border-destructive",
      )}
    >
      {editor ? <Toolbar editor={editor} /> : <div className="h-12 border-b" />}
      <div className="px-5 py-6 md:px-10 md:py-10">
        {editor ? (
          <EditorContent editor={editor} />
        ) : (
          <div className="min-h-[420px] animate-pulse space-y-3">
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-5/6 rounded bg-muted" />
            <div className="h-4 w-4/6 rounded bg-muted" />
          </div>
        )}
      </div>
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const [linkOpen, setLinkOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);

  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      h2: editor.isActive("heading", { level: 2 }),
      h3: editor.isActive("heading", { level: 3 }),
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
      underline: editor.isActive("underline"),
      bulletList: editor.isActive("bulletList"),
      orderedList: editor.isActive("orderedList"),
      blockquote: editor.isActive("blockquote"),
      link: editor.isActive("link"),
      linkHref: (editor.getAttributes("link").href as string | undefined) ?? "",
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  });

  const groups: { label: string; icon: React.ReactNode; active?: boolean; disabled?: boolean; shortcut?: string; run: () => void }[][] = [
    [
      { label: "Título", icon: <Heading2 />, active: state.h2, run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
      { label: "Subtítulo", icon: <Heading3 />, active: state.h3, run: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
    ],
    [
      { label: "Negrito", shortcut: "Ctrl+B", icon: <Bold />, active: state.bold, run: () => editor.chain().focus().toggleBold().run() },
      { label: "Itálico", shortcut: "Ctrl+I", icon: <Italic />, active: state.italic, run: () => editor.chain().focus().toggleItalic().run() },
      { label: "Sublinhado", shortcut: "Ctrl+U", icon: <Underline />, active: state.underline, run: () => editor.chain().focus().toggleUnderline().run() },
    ],
    [
      { label: "Lista", icon: <List />, active: state.bulletList, run: () => editor.chain().focus().toggleBulletList().run() },
      { label: "Lista numerada", icon: <ListOrdered />, active: state.orderedList, run: () => editor.chain().focus().toggleOrderedList().run() },
      { label: "Citação", icon: <Quote />, active: state.blockquote, run: () => editor.chain().focus().toggleBlockquote().run() },
      { label: "Divisor", icon: <Minus />, run: () => editor.chain().focus().setHorizontalRule().run() },
    ],
    [
      { label: "Link", shortcut: "Ctrl+K", icon: <Link2 />, active: state.link, run: () => setLinkOpen(true) },
      { label: "Imagem", icon: <ImagePlus />, run: () => setImageOpen(true) },
    ],
    [
      { label: "Desfazer", shortcut: "Ctrl+Z", icon: <Undo2 />, disabled: !state.canUndo, run: () => editor.chain().focus().undo().run() },
      { label: "Refazer", shortcut: "Ctrl+Shift+Z", icon: <Redo2 />, disabled: !state.canRedo, run: () => editor.chain().focus().redo().run() },
    ],
  ];

  return (
    <>
      <div
        role="toolbar"
        aria-label="Formatação"
        className="sticky top-[57px] z-10 flex flex-wrap items-center gap-1 rounded-t-xl border-b bg-card/95 px-2 py-1.5 backdrop-blur"
        onKeyDown={(event) => {
          if (event.key === "k" && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            setLinkOpen(true);
          }
        }}
      >
        {groups.map((group, index) => (
          <div key={index} className="flex items-center gap-0.5">
            {index > 0 && <span aria-hidden className="mx-1 h-5 w-px bg-border" />}
            {group.map((item) => (
              <Tooltip key={item.label}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={item.run}
                    disabled={item.disabled}
                    aria-label={item.label}
                    aria-pressed={item.active}
                    className={cn(
                      "grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-35 [&_svg]:size-4",
                      item.active && "bg-foreground text-background hover:bg-foreground hover:text-background",
                    )}
                  >
                    {item.icon}
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  {item.label}
                  {item.shortcut && <span className="ml-2 opacity-60">{item.shortcut}</span>}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        ))}
      </div>

      <LinkDialog
        open={linkOpen}
        onOpenChange={setLinkOpen}
        initialUrl={state.linkHref}
        onSubmit={(href) => {
          const chain = editor.chain().focus().extendMarkRange("link");
          if (href) chain.setLink({ href }).run();
          else chain.unsetLink().run();
        }}
      />
      <ImageDialog
        open={imageOpen}
        onOpenChange={setImageOpen}
        onInsert={(src, alt) => editor.chain().focus().setImage({ src, alt }).run()}
      />
    </>
  );
}
