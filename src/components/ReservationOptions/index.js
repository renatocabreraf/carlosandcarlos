import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import { useLanguage } from "i18n/context";

const phoneLinkStyle = {
  textDecoration: "underline",
  whiteSpace: "nowrap",
  "&:focus-visible": { outline: "2px solid #1c1813", outlineOffset: "3px" },
};

export default function ReservationOptions() {
  const { t } = useLanguage();

  return (
    <MKBox
      width="100%"
      sx={{ maxWidth: 600, mx: "auto", px: { xs: 1, sm: 2 }, pb: 3, textAlign: "center" }}
    >
      <MKTypography variant="body2" color="text" mb={2.5}>
        {t("home.reserve.chooseLocation")}
      </MKTypography>

      <MKBox mb={3}>
        <MKTypography
          variant="body2"
          sx={{ fontWeight: 600, letterSpacing: "1px", mb: "10px" }}
        >
          ARLINGTON HEIGHTS
        </MKTypography>
        <MKBox
          component="a"
          href="https://yelp.to/joDSHaQHMK"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            maxWidth: "100%",
            backgroundColor: "#db982e",
            color: "#1c1813",
            textDecoration: "none",
            font: "600 14px/1.4 Jost, Inter, sans-serif",
            letterSpacing: "0.7px",
            padding: "16px 25px",
            minHeight: "48px",
            boxSizing: "border-box",
            borderRadius: 0,
            textAlign: "center",
            "&:hover": { backgroundColor: "#e2a748", color: "#1c1813" },
            "&:focus-visible": { outline: "2px solid #1c1813", outlineOffset: "3px" },
          }}
        >
          {t("home.reserve.reserveOnYelp")}
        </MKBox>
        <MKTypography component="p" variant="body2" color="text" sx={{ mt: 1.5, fontSize: 14 }}>
          {t("home.reserve.preferToCall")}{" "}
          <MKTypography
            component="a"
            href="tel:+18472592600"
            variant="inherit"
            color="text"
            sx={phoneLinkStyle}
          >
            (847) 259-2600
          </MKTypography>
        </MKTypography>
      </MKBox>

      <MKBox sx={{ borderTop: "1px solid rgba(128,128,128,.35)", pt: 2.5 }}>
        <MKTypography
          variant="body2"
          sx={{ fontWeight: 600, letterSpacing: "1px", mb: "10px" }}
        >
          WILMETTE
        </MKTypography>
        <MKBox
          component="a"
          href="https://yelp.to/nlYZwd4EYc"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            maxWidth: "100%",
            backgroundColor: "#db982e",
            color: "#1c1813",
            textDecoration: "none",
            font: "600 14px/1.4 Jost, Inter, sans-serif",
            letterSpacing: "0.7px",
            padding: "16px 25px",
            minHeight: "48px",
            boxSizing: "border-box",
            borderRadius: 0,
            textAlign: "center",
            "&:hover": { backgroundColor: "#e2a748", color: "#1c1813" },
            "&:focus-visible": { outline: "2px solid #1c1813", outlineOffset: "3px" },
          }}
        >
          {t("home.reserve.reserveOnYelp")}
        </MKBox>
        <MKTypography component="p" variant="body2" color="text" sx={{ mt: 1.5, fontSize: 14 }}>
          {t("home.reserve.preferToCall")}{" "}
          <MKTypography
            component="a"
            href="tel:+18479205058"
            variant="inherit"
            color="text"
            sx={phoneLinkStyle}
          >
            (847) 920-5058
          </MKTypography>
        </MKTypography>
      </MKBox>
    </MKBox>
  );
}
