import chevronRight from "../assets/chevron-right.svg";

function Pagination({ page, setPage, totalPages }) {

  return (
    <div className="flex justify-center md:justify-end flex-wrap gap-2 mt-10">

      {[...Array(4)].map((_, i) => {
        const pageNum = i + 1;
        const isActive = page === pageNum;

        return (
          <button
            key={pageNum}
            onClick={() => setPage(pageNum)}
            className={"w-[35px] h-[35px] rounded flex items-center justify-center text-[16px] transition-colors " +
              (isActive ? "bg-[#46A358] text-white font-bold" : "border border-[#EAEAEA] text-[#3D3D3D] font-normal hover:bg-gray-100")}>
            {pageNum}
          </button>
        );
      })}

      {page < totalPages ? (
        <button
          onClick={() => setPage(page + 1)}
          className="w-[35px] h-[35px] rounded flex items-center justify-center border border-[#EAEAEA] text-[#3D3D3D] hover:bg-gray-100 transition-colors">
          <img src={chevronRight} alt="Next" className="w-[8px] object-contain" />
        </button>
      ) : null}

    </div>
  );
}

export default Pagination