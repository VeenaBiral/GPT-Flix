import Login from "./Login";

const Header = () => {
  return (
    <div className="absolute top-0 left-0 p-4 flex">
      <img
        className="w-40"
        src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
        alt="Netflix Logo"  
      />
      <button className="bg-red-600 px-4 py-2 rounded-xl hover:bg-red-700" 
      onClick={<Login/>}>Sign in</button>
    </div>
  );
};

export default Header;