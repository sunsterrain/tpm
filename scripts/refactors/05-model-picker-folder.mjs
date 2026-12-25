// Gives the model picker its own folder. Its pieces were split out of ModelPicker.jsx by hand first.
import { openProject, moveFiles } from "../refactor.mjs";
const names = ["ModelPicker.jsx", "ModelPickerElements.jsx", "ModelPickerSearchInput.jsx", "ModelPickerTrigger.jsx", "ModelPickerChoices.jsx", "ModelPickerSettingsItem.jsx", "ModelMenuItem.jsx", "ModelPresetList.jsx", "SelectedModelsSection.jsx", "ModelSettingsPresetNameInput.jsx", "ModelSettingsPresetNameInputElements.jsx", "modelPresets.js", "useModelPresetList.js"];
console.log(await moveFiles("source", new Map(names.map((name) => [`features/models/${name}`, `features/models/picker/${name}`]))));
