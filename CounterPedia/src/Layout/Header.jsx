
import logo from "../images/react.png"
function Header() {
    return (
        <div className="py-2 pl-2" style={{ borderButtom: "1px solid #777" }}>
            <img src={logo} style={{ height: "35px", verticalAlign: "top" }} />
            <span className="h2 pt-4 text-white-50">CountOPedia</span>
            <hr />
        </div>

    )
}
export default Header;
