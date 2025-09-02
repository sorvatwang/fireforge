
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

export default function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const templates = [
    { title: "Business Avatar", desc: "Formal look in suit", text: "Avatar in a business suit, office background" },
    { title: "Casual Avatar", desc: "Relaxed modern look", text: "Avatar in casual wear, coffee shop background" },
    { title: "Fantasy Avatar", desc: "Creative themed look", text: "Avatar in fantasy armor, magical forest background" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-10"
      >
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4">
          <span className="text-2xl font-bold text-blue-900">F</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-wide">Fire Forge</h1>
        <p className="text-blue-200 mt-2">AI Avatars. Voices. Videos. Instantly.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {templates.map((tpl, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
            onClick={() => setSelectedTemplate(tpl.text)}
          >
            <Card className="bg-white shadow-md hover:shadow-xl">
              <CardContent className="p-4 text-center">
                <h3 className="font-bold text-blue-900">{tpl.title}</h3>
                <p className="text-gray-600 text-sm">{tpl.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {selectedTemplate && (
        <div className="text-center">
          <h2 className="text-xl font-bold">Selected Template</h2>
          <p className="text-gray-200">{selectedTemplate}</p>
          <Button className="mt-4 bg-green-600 hover:bg-green-500">Generate Preview</Button>
        </div>
      )}
    </div>
  );
}
