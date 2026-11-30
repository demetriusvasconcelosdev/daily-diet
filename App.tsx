import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "./useList";

const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
export default function App() {
  const [items, set] = useList<{
    name: string;
    notes: string;
    when: string;
    diet: boolean;
  }>();
  const [name, write] = useState(""),
    [notes, describe] = useState(""),
    [when, date] = useState(new Date().toLocaleString()),
    [diet, toggle] = useState(true),
    [index, edit] = useState(-1);

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Daily Diet
      </Text>
      <Title>
        {Math.round(
          (100 * items.filter((x) => x.diet).length) / (items.length || 1),
        )}
        % dentro da dieta
      </Title>
      <Field value={name} onChangeText={write} placeholder="Refeição" />
      <Field value={notes} onChangeText={describe} placeholder="Descrição" />
      <Field value={when} onChangeText={date} placeholder="Data e hora" />
      <Action
        title={diet ? "✓ Dentro da dieta" : "Fora da dieta"}
        onPress={() => toggle(!diet)}
      />
      <Action
        title="Salvar"
        onPress={() => {
          if (!name.trim() || !when) return;
          const next = [...items];
          next[index < 0 ? next.length : index] = { name, notes, when, diet };
          set(next);
          edit(-1);
          write("");
          describe("");
        }}
      />
      {items.map((x, i) => (
        <Card key={i}>
          <Title>
            {x.diet ? "✓" : "×"} {x.name}
          </Title>
          <Text>
            {x.when} • {x.notes}
          </Text>
          <Action
            title="Editar"
            onPress={() => {
              write(x.name);
              describe(x.notes);
              date(x.when);
              toggle(x.diet);
              edit(i);
            }}
          />
          <Action
            title="Remover"
            onPress={() =>
              Alert.alert("Excluir refeição?", x.name, [
                { text: "Cancelar" },
                {
                  text: "Excluir",
                  onPress: () => {
                    set(items.filter((y) => y !== x));
                    edit(-1);
                  },
                },
              ])
            }
          />
        </Card>
      ))}
    </ScrollView>
  );
}
