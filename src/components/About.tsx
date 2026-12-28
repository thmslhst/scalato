import { useRef } from 'react';

const link = 'underline underline-offset-2 focus-visible:bg-(--ink) focus-visible:text-(--paper)';

// The logo, and the box it opens. A native modal <dialog>: Escape, focus and
// the page behind it being inert come with it.
export default function About({ count }: { count: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <h1 className="m-0 mb-[5px] font-logo text-[20px] leading-none font-normal">
        <button
          type="button"
          aria-haspopup="dialog"
          title="about"
          className="cursor-pointer"
          onClick={() => dialog.current?.showModal()}
        >
          Scalato
        </button>
      </h1>
      <dialog
        ref={dialog}
        aria-labelledby="about-title"
        // The content fills the box, so a click on the dialog itself is on the backdrop.
        onClick={e => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[26rem] max-w-[calc(100vw-2rem)] border border-(--ink) bg-(--paper) text-[12px] text-(--ink) backdrop:bg-(--paper)/75"
      >
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-baseline justify-between">
            <h2 id="about-title" className="m-0 font-logo text-[20px] leading-none font-normal">Scalato</h2>
            <button
              type="button"
              className="cursor-pointer underline-offset-2 hover:underline focus-visible:underline"
              onClick={() => dialog.current?.close()}
            >
              close
            </button>
          </div>
          <p className="m-0">
            A browser for the{' '}
            <a className={link} href="https://www.huygens-fokker.org/scala/" target="_blank" rel="noreferrer">Scala archive</a>
            {' '}of tunings: {count.toLocaleString('en')} scales, each with its graph, its facts, a table of
            degrees and a keyboard to play it on.
          </p>
          <p className="m-0 text-(--ink)/70">
            The scale files come from the archive by Manuel Op de Coul and its contributors.
          </p>
          <p className="m-0 border-t border-(--ink)/25 pt-4">
            Source on GitHub:{' '}
            <a className={link} href="https://github.com/thmslhst/scalato" target="_blank" rel="noreferrer">thmslhst/scalato</a>
          </p>
        </div>
      </dialog>
    </>
  );
}
