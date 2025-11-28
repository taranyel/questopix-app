import { Edit, Save } from "lucide-react"
import { PrimaryButton } from "src/components/ui/Button"

export const EditorHeader = () => {
    return (
        <div>
            <div className="flex justify-between m-6">
          <div className="text-text-primary">
            <h1 className=" text-3xl mb-2">Game Game</h1>
            <button className="flex gap-2 hover:text-text-secondary">
              <Edit />
              <p className="underline">Upravit informace o hře</p>
            </button>
          </div>

          <PrimaryButton className="">
            <Save />
            Uložit hru
          </PrimaryButton>
        </div>
        <hr className="border-t border-background-tertiary" />
        </div>
    )
}