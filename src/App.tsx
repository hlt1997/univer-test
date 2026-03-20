import { UniverSheetsCorePreset } from "@univerjs/preset-sheets-core";
import sheetsCoreZhCN from "@univerjs/preset-sheets-core/locales/zh-CN";
import {
  createUniver,
  FUniver,
  LocaleType,
  mergeLocales,
} from "@univerjs/presets";
import { WORKBOOK_DATA } from "./data";

import "./index.css";

import "@univerjs/preset-sheets-core/lib/index.css";
import { useEffect, useRef } from "react";

export default function App() {
  const univerAPIRef = useRef<FUniver>(null);

  useEffect(() => {
    const { univerAPI } = createUniver({
      locale: LocaleType.ZH_CN,
      locales: {
        [LocaleType.ZH_CN]: mergeLocales(sheetsCoreZhCN),
      },
      presets: [
        UniverSheetsCorePreset({
          container: "app",
        }),
      ],
    });

    univerAPIRef.current = univerAPI;
    univerAPI.createWorkbook(WORKBOOK_DATA);
  }, []);

  const handleChangeCell = () => {
    if (!univerAPIRef.current) return;
    const activeWorkbook = univerAPIRef.current?.getActiveWorkbook();

    const fWorkSheet = activeWorkbook?.getActiveSheet();
    const fRange = fWorkSheet?.getRange("A1");
    fRange?.setValues({
      "0": {
        "0": {
          v: "Hello World",
        },
      },
    });
  };

  return (
    <>
      <button
        onClick={() => {
          handleChangeCell();
        }}
      >
        点击修改单元格
      </button>
      <div id="app"></div>
    </>
  );
}
