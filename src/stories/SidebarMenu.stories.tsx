/* eslint-disable storybook/no-renderer-packages */
import { useState } from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { MenuItem, SidebarMenu } from "../components/SidebarMenu/SidebarMenu";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
};

export default meta;

const Template: StoryFn<typeof SidebarMenu> = (args) => {
  const [isOpen, setIsOpen] = useState(args.isOpen || false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          marginBottom: "1rem",
          padding: "0.5rem 1rem",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#4f46e5",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Open Sidebar
      </button>
      <SidebarMenu {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

// firts level
const oneLevelItems: MenuItem[] = [
  { label: "Home" },
  { label: "About" },
  { label: "Contact" },
];

// second level
const twoLevelItems: MenuItem[] = [
  {
    label: "Products",
    subItems: [
      { label: "Product A" },
      { label: "Product B" },
      { label: "Product C" },
    ],
  },
  { label: "Services" },
  {
    label: "Company",
    subItems: [{ label: "Team" }, { label: "Careers" }],
  },
];

export const OneLevelMenu = Template.bind({});
OneLevelMenu.args = {
  items: oneLevelItems,
  isOpen: false,
};

export const TwoLevelMenu = Template.bind({});
TwoLevelMenu.args = {
  items: twoLevelItems,
  isOpen: false,
};
