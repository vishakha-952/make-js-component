import createComponent from "../../utils.mjs";

export default async function solidWizard(componentName, folder) {
  return {
    componentName,
    framework: "solid",
    template: "component.tsx",
    folder,
  };
}
