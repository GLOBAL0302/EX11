import ChromeReaderModeIcon from "@mui/icons-material/ChromeReaderMode";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

import CurrentUser from "./CurrentUser";
import Incognito from "./Incognito";
import { selectUser } from "../../features/User/usersSlice";

const AppToolBar = () => {
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);

  return (
    <div className="p-4 bg-zinc-900 mb-5 flex justify-between">
      <ChromeReaderModeIcon
        fontSize="large"
        sx={{ color: "white" }}
        onClick={() => navigate("/")}
      />
      <div className="flex gap-3">
        {user ? <CurrentUser user={user} /> : <Incognito />}
      </div>
    </div>
  );
};

export default AppToolBar;
