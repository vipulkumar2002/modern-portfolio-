import {
  SiFacebook,
  SiGithub,
  SiLinkedin,
  SiWhatsapp,
} from "react-icons/si";

const FIRST_CARD_ANIMATION_OFFERINGS = {
  initial: {
    x: 20,
    rotate: -5,
  },
  hover: {
    x: 0,
    rotate: 0,
  },
};
const SECOND_CARD_ANIMATION_OFFERINGS = {
  initial: {
    x: -20,
    rotate: 5,
  },
  hover: {
    x: 0,
    rotate: 0,
  },
};

const FILE_TREE_ELEMENTS = [
  {
    id: "1",
    isSelectable: true,
    name: "src",
    children: [
      {
        id: "2",
        isSelectable: true,
        name: "app",
        children: [
          {
            id: "3",
            isSelectable: true,
            name: "layout.tsx",
          },
          {
            id: "4",
            isSelectable: true,
            name: "page.tsx",
          },
        ],
      },
      {
        id: "5",
        isSelectable: true,
        name: "components",
        children: [
          {
            id: "6",
            isSelectable: true,
            name: "header.tsx",
          },
          {
            id: "7",
            isSelectable: true,
            name: "footer.tsx",
          },
        ],
      },
      {
        id: "8",
        isSelectable: true,
        name: "lib",
        children: [
          {
            id: "9",
            isSelectable: true,
            name: "utils.ts",
          },
        ],
      },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    href:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ??
      "https://www.linkedin.com/in/vipul-p-46171118a/",
    label: "LinkedIn",
    icon: <SiLinkedin />,
  },
  {
    href: process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/vipulkumar2002",
    label: "GitHub",
    icon: <SiGithub />,
  },
  {
    href: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/917415384611",
    label: "Whatsapp",
    icon: <SiWhatsapp />,
  },
  {
    href:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ??
      "https://www.facebook.com/vipul.patel.393187",
    label: "Facebook",
    icon: <SiFacebook />,
  },
];

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "vipulkumarpatel2002@gmail.com";
const CONTACT_PHONE =
  process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+917415384611";

export {
  FIRST_CARD_ANIMATION_OFFERINGS,
  SECOND_CARD_ANIMATION_OFFERINGS,
  FILE_TREE_ELEMENTS,
  SOCIAL_LINKS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
};
