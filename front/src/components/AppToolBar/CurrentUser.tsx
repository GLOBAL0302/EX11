import { Button, Menu, MenuItem, Typography } from "@mui/material";
import type { IUser } from "../../types";
import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { unsetUser } from "../../features/User/usersSlice";
import { logOutThunk } from "../../features/User/usersThunk";

interface Props {
  user: IUser;
}

const CurrentUser: React.FC<Props> = ({ user }) => {
  const dispatch = useAppDispatch();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogOut = async () => {
    handleClose();
    await dispatch(logOutThunk());
    await dispatch(unsetUser());
  };

  const gotoAddItem = () => {
    handleClose();
    navigate("/addItem");
  };
  return (
    <>
      <Button
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Typography
          component="p"
          variant="body2"
          className="mr-2 underline underline-offset-8 text-white"
        >
          {user.displayName}
        </Typography>
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": "basic-button",
          },
        }}
      >
        <MenuItem onClick={handleLogOut}>LogOut</MenuItem>
        <MenuItem onClick={gotoAddItem}>Add Item</MenuItem>
      </Menu>
    </>
  );
};

export default CurrentUser;
