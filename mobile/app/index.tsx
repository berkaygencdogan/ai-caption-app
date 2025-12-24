import {
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  Image,
} from "react-native";
import { useState } from "react";
import { generateImage } from "../src/services/api";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onGenerate = async () => {
    console.log("PROMPT:", prompt);

    if (!prompt.trim()) {
      alert("Prompt empty");
      return;
    }

    setLoading(true);
    setImageUrl(null);

    try {
      const data = await generateImage(prompt);
      console.log("IMAGE URL:", data.imageUrl);
      setImageUrl(data.imageUrl);
    } catch (e) {
      console.log("ERROR:", e);
      alert("Image generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 60 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>AI Image Generator</Text>

      <TextInput
        placeholder="Describe the image you want..."
        value={prompt}
        onChangeText={setPrompt}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderRadius: 6,
        }}
      />

      <Button title="Generate Image" onPress={onGenerate} />

      {loading && <ActivityIndicator style={{ marginTop: 20 }} />}

      {imageUrl && (
        <Image
          source={{ uri: imageUrl }}
          style={{ width: "100%", height: 300, marginTop: 20, borderRadius: 8 }}
          resizeMode="cover"
        />
      )}
    </View>
  );
}
