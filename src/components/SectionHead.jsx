const SectionHead = ({ id, title, note }) => (
  <div className="border-t border-rule pb-8 pt-10 md:pb-10 md:pt-12">
    <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-8">
      <h2
        id={id}
        className="text-[32px] font-medium leading-[1.05] text-ink md:text-[38px]"
      >
        {title}
      </h2>
      {note && <p className="text-[15px] text-muted">{note}</p>}
    </div>
  </div>
);

export default SectionHead;
