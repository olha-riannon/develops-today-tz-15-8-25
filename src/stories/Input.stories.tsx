/* eslint-disable storybook/no-renderer-packages */
import { useState } from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { Input } from "../components/Input/Input";

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
  argTypes: {
    type: { control: "select", options: ["text", "password", "number"] },
    clearable: { control: "boolean" },
    value: { control: "text" },
    placeholder: { control: "text" },
  },
};

export default meta;

const Template: StoryFn<typeof Input> = (args) => {
  const [value, setValue] = useState(args.value || "");
  return <Input {...args} value={value} onChange={setValue} />;
};

export const TextInput = Template.bind({});
TextInput.args = {
  type: "text",
  clearable: false,
  value: "",
  placeholder: "Enter text",
};

export const TextInputClearable = Template.bind({});
TextInputClearable.args = {
  type: "text",
  clearable: true,
  value: "",
  placeholder: "Clearable text",
};

export const PasswordInput = Template.bind({});
PasswordInput.args = {
  type: "password",
  clearable: true,
  value: "",
  placeholder: "Enter password",
};

export const NumberInput = Template.bind({});
NumberInput.args = {
  type: "number",
  clearable: true,
  value: "",
  placeholder: "Enter number",
};
