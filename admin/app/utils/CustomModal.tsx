"use client";

import { Box, Modal } from "@mui/material";
import React, { FC } from "react";
import { BiX } from "react-icons/bi";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
  component: React.ReactNode;
  setRoute: (route: string) => void;
};

const CustomModal: FC<Props> = ({ open, setOpen, component }) => {
  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(2, 6, 23, 0.55)",
            backdropFilter: "blur(4px)",
          },
        },
      }}
    >
      <Box className="absolute left-1/2 top-1/2 max-h-[92vh] w-[92%] max-w-[440px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl outline-none dark:border-slate-700 dark:bg-slate-900 sm:p-8">
        <button
          type="button"
          aria-label="Close dialog"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <BiX size={22} />
        </button>
        {component}
      </Box>
    </Modal>
  );
};

export default CustomModal;
