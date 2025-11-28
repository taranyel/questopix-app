import { X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Input } from "src/components/ui/input";
import { MapPreview } from "./MapPreview";

export const Stage = () => {
  const [stageType, setStageType] = useState<string>("");
  const [questionType, setQuestionType] = useState<string>("");

  const handleSetStageType = (value: string) => {
    setStageType(value);
    setQuestionType("");
  };

  return (
    <div className="py-3 space-y-4">
      <div className="flex items-start justify-between w-full">
        <div className="flex flex-col space-y-4">
          <h1 className="text-text-primary text-xl">Stage 2</h1>
          <Select value={stageType} onValueChange={handleSetStageType}>
            <SelectTrigger className="bg-background-tertiary border-0 text-text-primary">
              <SelectValue placeholder="Typ stanoviště" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="find">Najdi místo</SelectItem>
              <SelectItem value="question">Odpověz na otázku</SelectItem>
              <SelectItem value="task">Splň úkol</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <button>
          <X className="text-text-secondary hover:text-text-primary transition-colors w-6 h-6 mt-2" />
        </button>
      </div>

      <div className="flex gap-4">
        <div className="space-y-4 flex-1">
          <Input
            type="text"
            placeholder={stageType === "question" ? "Otázka" : "Název"}
            className="text-text-primary bg-background-tertiary border-0"
          />
          <Input
            type="text"
            placeholder="Popis"
            className="text-text-primary bg-background-tertiary border-0"
          />
          {stageType === "question" && (
            <div className="space-y-4">
              <Select value={questionType} onValueChange={setQuestionType}>
                <SelectTrigger className="w-[180px] bg-background-tertiary border-0 text-text-primary">
                  <SelectValue placeholder="Typ odpovědi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Jendna správna</SelectItem>
                  <SelectItem value="multiple">Více správných</SelectItem>
                </SelectContent>
              </Select>
              <div className="grid grid-cols-2 grid-rows-2 gap-4">
                <Input
                  type="text"
                  placeholder="Možnost 1"
                  className="text-text-primary bg-background-tertiary border-0"
                />
                <Input
                  type="text"
                  placeholder="Možnost 2"
                  className="text-text-primary bg-background-tertiary border-0 row-start-2 col-start-1"
                />
                <Input
                  type="text"
                  placeholder="Možnost 3"
                  className="text-text-primary bg-background-tertiary border-0"
                />
                <Input
                  type="text"
                  placeholder="Možnost 4"
                  className="text-text-primary bg-background-tertiary border-0"
                />
              </div>
            </div>
          )}
          {stageType === "task" && (
            <div>
              <Select>
                <SelectTrigger className="w-[180px] bg-background-tertiary border-0 text-text-primary">
                  <SelectValue placeholder="Typ úkolu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Nevim</SelectItem>
                  <SelectItem value="2">Co</SelectItem>
                  <SelectItem value="3">Tu</SelectItem>
                  <SelectItem value="4">Bude</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <Input
            type="number"
            min="0"
            placeholder="Body za splnění"
            className="text-text-primary bg-background-tertiary border-0"
          />
          <Input
            type="number"
            max="0"
            placeholder="Body za přeskočení"
            className="text-text-primary bg-background-tertiary border-0"
          />
          <p className="text-text-secondary pb-3 text-sm">
            Tyto body budou odečteny z hráčova skóre.
          </p>
        </div>

        {stageType === "find" && <MapPreview className="h-60 flex-1" />}
      </div>

      <hr className="border-t border-background-tertiary" />
    </div>
  );
};
