export default function Card({children, className=""}) {
    return (
        <div className={`rounded-lg bg-[#222A28] py-8 px-5 outline outline-white/15 ${className}`}>
            {children}
        </div>
    )
}