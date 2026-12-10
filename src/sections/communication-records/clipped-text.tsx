import { Tooltip, Typography } from "@mui/material";

const Clipped = ({ text, width = 240 }: { text: string | null; width?: number }) =>
  text ? (
    <Tooltip title={text}>
      <Typography variant="body2" noWrap sx={{ maxWidth: width }}>
        {text}
      </Typography>
    </Tooltip>
  ) : (
    <>—</>
  );

export default Clipped;
