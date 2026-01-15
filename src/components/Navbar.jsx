export default function Navbar({onOpen}){
    return (
      <div className="navbar bg-base-100 shadow-sm">
      {/* Left: Logo */}
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
    
      {/* Center: Search Input */}
      <div className="flex-1 flex justify-center">
        <input
          type="text"
          placeholder="Search"
          className="input input-bordered w-40 h-15 md:w-64"
        />
      </div>
    
      {/* Right: Menu Button */}
      <div className="flex-none">
      <button className="btn btn-lg btn-primary mr-10" onClick= {onOpen}>Add Client</button>
          {/* <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block h-5 w-5 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
            ></path>
          </svg> */}
      </div>
    </div>
    
    )
}