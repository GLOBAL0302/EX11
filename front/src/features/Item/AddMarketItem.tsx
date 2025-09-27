import styled from "@emotion/styled";
import type { IMarketItemMutation } from "../../types";
import { useState } from "react";
import {
  selectPostResponseError,
  selectSubmittingMarketItems,
} from "./ItemSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { useNavigate } from "react-router-dom";
import { submitMarketItemThunk } from "./itemThunks";
import {
  Alert,
  Avatar,
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import PostAddIcon from "@mui/icons-material/PostAdd";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from "@mui/icons-material/Download";
import { CATEGORIES } from "../../GlobalConstant";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const initialState = {
  title: "",
  price:"",
  description: "",
  category: "",
  image: null,
};

const AddMarketItem = () => {
  const [marketItemForm, setMarketItemForm] =
    useState<IMarketItemMutation>(initialState);
  const submittingItem = useAppSelector(selectSubmittingMarketItems);
  const submitError = useAppSelector(selectPostResponseError);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setMarketItemForm((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setMarketItemForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitPostForm = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(marketItemForm);

    // try {
    //   await dispatch(submitMarketItemThunk(marketItemForm)).unwrap();
    //   navigate("/");
    // } catch (e) {
    //   console.error(e);
    // }
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files, name } = e.target;
    if (files) {
      setMarketItemForm((prevState) => ({
        ...prevState,
        [name]: files[0] || null,
      }));
    }
  };

  return (
    <Box component="div" className="flex flex-col items-center gap-4">
      <Avatar>
        <PostAddIcon />
      </Avatar>
      <Typography variant="h4" component="h5">
        Add Item
      </Typography>
      {submitError && <Alert severity="error">{submitError.error}</Alert>}
      <Box
        component="form"
        onSubmit={onSubmitPostForm}
        className="w-96 flex flex-col gap-2"
      >
        <TextField
          id="title"
          name="title"
          value={marketItemForm.title}
          label="Title"
          fullWidth
          variant="filled"
          onChange={onChange}
          type="text"
          
        />
         <TextField
          id="price"
          name="price"
          value={marketItemForm.price}
          label="Price"
          fullWidth
          variant="filled"
          onChange={onChange}
          type="number"
        />
        <textarea
          aria-label="minimum height"
          placeholder="Description"
          id="description"
          name="description"
          onChange={onChange}
          value={marketItemForm.description}
          rows={6}
          className="border-2 p-2 "
        />
        <Button
          color={marketItemForm.image ? "success" : "primary"}
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={
            marketItemForm.image ? <CloudUploadIcon /> : <DownloadIcon />
          }
        >
          {marketItemForm.image ? marketItemForm.image.name : "Upload files"}
          <VisuallyHiddenInput
            name="image"
            id="image"
            type="file"
            onChange={handleImage}
            multiple
          />
        </Button>
        <Select
          required
          labelId="Category"
          id="category"
          name="category"
          value={marketItemForm.category}
          label="category"
          onChange={handleSelectChange}
        >
          <MenuItem value="" disabled>
            Select Type
          </MenuItem>
          {CATEGORIES.map((item) => (
            <MenuItem value={item}>{item.toLocaleUpperCase()}</MenuItem>
          ))}
        </Select>

        <Button
          disabled={submittingItem}
          loading={submittingItem}
          variant="contained"
          color="primary"
          type="submit"
        >
          Submit Post
        </Button>
      </Box>
    </Box>
  );
};

export default AddMarketItem;
