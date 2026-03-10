import { useState, useRef, useCallback } from "react";

export function useNoteEditor(initialContent: string = "") {
  const editorRef = useRef<HTMLDivElement>(null);

  // Usamos Refs para el historial, esto evita que React destruya el editor al escribir
  const historyState = useRef({ list: [initialContent], step: 0 });
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    list: false,
    numlist: false,
  });

  const updateHistoryState = () => {
    setCanUndo(historyState.current.step > 0);
    setCanRedo(
      historyState.current.step < historyState.current.list.length - 1,
    );
  };

  const checkFormatting = useCallback(() => {
    if (!editorRef.current) return;

    // FIX: Solo verificamos el formato si el cursor está dentro del editor de la nota.
    // Si el usuario está en el input del Título, apagamos los botones.
    if (document.activeElement !== editorRef.current) {
      setActiveFormats({
        bold: false,
        italic: false,
        list: false,
        numlist: false,
      });
      return;
    }

    setActiveFormats((prev) => {
      const next = {
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        list: document.queryCommandState("insertUnorderedList"),
        numlist: document.queryCommandState("insertOrderedList"),
      };
      if (
        prev.bold !== next.bold ||
        prev.italic !== next.italic ||
        prev.list !== next.list ||
        prev.numlist !== next.numlist
      )
        return next;
      return prev;
    });
  }, []);

  const saveToHistory = useCallback((newHtml: string) => {
    const { list, step } = historyState.current;
    if (list[step] === newHtml) return;

    const newList = list.slice(0, step + 1);
    newList.push(newHtml);
    historyState.current = { list: newList, step: newList.length - 1 };
    updateHistoryState();
  }, []);

  const handleUndo = useCallback(() => {
    const { list, step } = historyState.current;
    if (step > 0) {
      const prevHtml = list[step - 1];
      historyState.current.step = step - 1;
      if (editorRef.current) editorRef.current.innerHTML = prevHtml;
      updateHistoryState();
      setTimeout(checkFormatting, 10);
    }
  }, [checkFormatting]);

  const handleRedo = useCallback(() => {
    const { list, step } = historyState.current;
    if (step < list.length - 1) {
      const nextHtml = list[step + 1];
      historyState.current.step = step + 1;
      if (editorRef.current) editorRef.current.innerHTML = nextHtml;
      updateHistoryState();
      setTimeout(checkFormatting, 10);
    }
  }, [checkFormatting]);

  const handleInput = useCallback(
    (e: React.FormEvent<HTMLDivElement>) => {
      saveToHistory(e.currentTarget.innerHTML);
    },
    [saveToHistory],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.ctrlKey && e.key.toLowerCase() === "z") {
        e.preventDefault();
        handleUndo();
      } else if (
        e.ctrlKey &&
        (e.key.toLowerCase() === "y" ||
          (e.shiftKey && e.key.toLowerCase() === "z"))
      ) {
        e.preventDefault();
        handleRedo();
      } else if (e.key === "Enter") {
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;

        let node = selection.anchorNode;
        let checkboxDiv = null;

        while (node && node !== editorRef.current) {
          if (
            node.nodeType === 1 &&
            (node as HTMLElement).tagName === "DIV" &&
            (node as HTMLElement).querySelector('input[type="checkbox"]')
          ) {
            checkboxDiv = node as HTMLElement;
            break;
          }
          node = node.parentNode;
        }

        // Logica inteligente para el Enter en Checkboxes
        if (checkboxDiv) {
          e.preventDefault();
          const span = checkboxDiv.querySelector("span");

          if (
            span &&
            span.textContent?.replace(/[\u200B-\u200D\uFEFF]/g, "").trim() ===
              ""
          ) {
            // Si está vacío, salimos del checkbox
            const newDiv = document.createElement("div");
            newDiv.innerHTML = "<br>";
            checkboxDiv.parentNode?.replaceChild(newDiv, checkboxDiv);
            const newRange = document.createRange();
            newRange.setStart(newDiv, 0);
            newRange.collapse(true);
            selection.removeAllRanges();
            selection.addRange(newRange);
          } else {
            // Si tiene texto, creamos uno nuevo abajo
            const newCheckbox = document.createElement("div");
            newCheckbox.className = "flex items-start gap-2 my-1";
            newCheckbox.innerHTML = `<input type="checkbox" class="mt-1.5 w-4 h-4 accent-[#fbbd04] cursor-pointer" contenteditable="false"><span contenteditable="true" class="flex-1 outline-none min-h-[24px]">\u200B</span>`;
            checkboxDiv.parentNode?.insertBefore(
              newCheckbox,
              checkboxDiv.nextSibling,
            );
            const newRange = document.createRange();
            newRange.selectNodeContents(newCheckbox.querySelector("span")!);
            newRange.collapse(false);
            selection.removeAllRanges();
            selection.addRange(newRange);
          }
          if (editorRef.current) saveToHistory(editorRef.current.innerHTML);
          setTimeout(checkFormatting, 10);
        } else {
          setTimeout(checkFormatting, 10);
        }
      } else {
        setTimeout(checkFormatting, 10);
      }
    },
    [handleUndo, handleRedo, saveToHistory, checkFormatting],
  );

  const applyFormat = useCallback(
    (format: "bold" | "italic" | "list" | "numlist" | "checkbox") => {
      // 1. FOCO INTELIGENTE: Si el cursor no está en el editor, lo forzamos.
      if (
        !editorRef.current?.contains(window.getSelection()?.anchorNode || null)
      ) {
        editorRef.current?.focus();
      }

      if (format === "checkbox") {
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0) return;
        const range = selection.getRangeAt(0);
        const div = document.createElement("div");
        div.className = "flex items-start gap-2 my-1";
        div.innerHTML = `<input type="checkbox" class="mt-1.5 w-4 h-4 accent-[#fbbd04] cursor-pointer" contenteditable="false"><span contenteditable="true" class="flex-1 outline-none min-h-[24px]">${range.toString() || "\u200B"}</span>`;
        range.deleteContents();
        range.insertNode(div);
        const br = document.createElement("br");
        div.parentNode?.insertBefore(br, div.nextSibling);
        range.selectNodeContents(div.querySelector("span")!);
        range.collapse(false);
        if (editorRef.current) saveToHistory(editorRef.current.innerHTML);
      } else {
        const commandMap: Record<string, string> = {
          bold: "bold",
          italic: "italic",
          list: "insertUnorderedList",
          numlist: "insertOrderedList",
        };
        document.execCommand(commandMap[format], false);
      }

      setTimeout(checkFormatting, 10);
    },
    [saveToHistory, checkFormatting],
  );

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  }, []);

  const handleEditorClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" &&
        (target as HTMLInputElement).type === "checkbox"
      ) {
        setTimeout(() => {
          if (editorRef.current) saveToHistory(editorRef.current.innerHTML);
        }, 10);
      }
      checkFormatting();
    },
    [saveToHistory, checkFormatting],
  );

  const resetEditor = useCallback(
    (newContent: string = "") => {
      historyState.current = { list: [newContent], step: 0 };
      updateHistoryState();
      if (editorRef.current) editorRef.current.innerHTML = newContent;
      setTimeout(checkFormatting, 10);
    },
    [checkFormatting],
  );

  const getHtmlContent = useCallback(() => {
    return editorRef.current?.innerHTML || "";
  }, []);

  return {
    editorRef,
    getHtmlContent,
    saveToHistory,
    handleUndo,
    handleRedo,
    handleKeyDown,
    applyFormat,
    handlePaste,
    handleEditorClick,
    handleInput,
    resetEditor,
    canUndo,
    canRedo,
    activeFormats,
    checkFormatting,
  };
}
