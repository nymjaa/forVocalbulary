"use client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "@/components/icons/plus";

import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";
import { useState } from "react";

const plus = () => {
  const supabase = supabaseClient();
  const router = useRouter();
  const items = [
    { label: "Verb", value: "Verb" },
    { label: "Noun", value: "Noun" },
    { label: "Adj", value: "Adj" },
    { label: "Adv", value: "Adv" },
    { label: "PhraselV", value: "PhraselV" },
    { label: "Idiom", value: "Idiom" },
  ];

  const [words, setWords] = useState([
    {
      newWord: "",
      option: ["verb", "noun", "adjective"],
      translation: "",
      exampleSentences: "",
    },
  ]);

  const handlePlus = () => {
    setWords((prev) => [
      ...prev,
      {
        newWord: "",
        option: ["verb", "noun", "adjective"],
        translation: "",
        exampleSentences: "",
      },
    ]);
  };


  

  return (
    <div>
      {words.map((word, index) => {
        return (
          <div>
            <input placeholder="new word" />
            <div>
              <Select items={items}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {items.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <input placeholder="translation" />
              <input placeholder="example sentence" />
            </div>
          </div>
        );
      })}
      <Plus onClick={handlePlus} />
    </div>
  );
};
export default plus;
