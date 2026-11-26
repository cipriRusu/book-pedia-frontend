import React from "react";
import type { ITag } from "../interfaces/ICommonInterfaces";
import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxItem,
    ComboboxList,
    ComboboxValue,
    useComboboxAnchor
} from "../../components/ui/combobox";

interface IFilterParams {
    tags: ITag[];
    setSearchParams: any
}

const Filter = ({ tags, setSearchParams }: IFilterParams) => {
    const anchor = useComboboxAnchor()
    return < div className="mb-6" >
        <Combobox
            multiple
            autoHighlight
            items={tags || []}
            onValueChange={(selectedTags: string[]) => setSearchParams(`tag=${selectedTags.map((tag: string) => tag).join(',')}`)}
        >
            <ComboboxChips ref={anchor} className="w-full max-w-xs">
                <ComboboxValue>
                    {(tagStrings: string[]) => (
                        <React.Fragment>
                            {tagStrings.map((tagString: string, index: number) => (
                                <ComboboxChip key={index}>{tagString}</ComboboxChip>
                            ))}
                            <ComboboxChipsInput />
                        </React.Fragment>
                    )}
                </ComboboxValue>
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
                <ComboboxEmpty>No items found.</ComboboxEmpty>
                <ComboboxList>
                    {(tag: ITag, index: number) => (
                        <ComboboxItem key={index} value={tag.title}>
                            {tag.title}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    </div >
}

export default Filter