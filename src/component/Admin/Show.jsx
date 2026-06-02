import { useSelector } from "react-redux";

const Show = () => {

  const users = useSelector((state)=> state.user?.users || state.user?.users);
  const books = useSelector((state)=> state.book?.books || state.book?.books);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-1 mb-10 bg-[#e2e8f0] border border-[#e2e8f0] rounded overflow-hidden">
        {/* Stat Card 1 */}
        <div className="bg-white p-8 flex flex-col justify-between">
          <span className="text-xs font-mono tracking-wider text-[#64748b] uppercase">
            01. Cataloged Books
          </span>
          <h3 className="text-4xl font-light text-[#111827] mt-4 tracking-tighter">
            {books.length}
          </h3>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-white p-8 flex flex-col justify-between">
          <span className="text-xs font-mono tracking-wider text-[#64748b] uppercase">
            02. Active Registry
          </span>
          <h3 className="text-4xl font-light text-[#111827] mt-4 tracking-tighter">
           {users.length}
          </h3>
        </div>

      </div>

      <div className="bg-white rounded border border-[#e2e8f0] p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-mono tracking-widest text-[#111827] uppercase font-bold">
            Activity Logs
          </h3>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>
        <div className="font-mono text-xs text-[#64748b] bg-[#f8fafc] border border-[#e2e8f0] p-6 rounded leading-relaxed">
          No structural issues identified. The system state is operational and
          running flawlessly.
        </div>
      </div>
    </>
  );
};

export default Show;
