import { ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import './global.css';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Line } from 'react-native-svg';

function chunkArray<T>(
  items: T[],
  chunkSize: number,
  filler?: T | null
): T[][] {
  const chunks: T[][] = [];

  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    // If a filler is provided, fill the last chunk until it has chunkSize items
    if (filler !== undefined && chunk.length < chunkSize) {
      while (chunk.length < chunkSize) {
        chunk.push(filler as T);
      }
    }
    chunks.push(chunk);
  }

  return chunks;
}

const ROW_HEIGHT = 180;
const START_Y = 40;

const getRowY = (index: number) =>
  START_Y + index * ROW_HEIGHT;

export default function App() {
  const [progress] = useState<{ title: string, subtitle?: string, progress: number }[]>([
    {
      title: "Programming Basics",
      progress: 100,
    },
    {
      title: "Git & Version Control",
      progress: 100,
    },
    {
      title: "Learn React",
      subtitle: "Component Lifecycle",
      progress: 40,
    },
    {
      title: "Core Mobile UI Build",
      progress: 0,
    },
    {
      title: "Access Device Features",
      progress: 0,
    },
    {
      title: "Navigations and Forms",
      progress: 0,
    },
    {
      title: "Backend Architecture",
      progress: 0,
    },
    {
      title: "Node.js & Express",
      progress: 0,
    },
    {
      title: "Authentication & Authorization",
      progress: 0,
    },
    {
      title: "Write and Run Tests",
      progress: 0,
    },
    {
      title: "Publish your Mobile App",
      progress: 0,
    },
  ]);

  return (
    <SafeAreaView
      className={`flex-1 bg-[#fff]`}
      edges={["top", "bottom"]}
    >
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 35,
          flexGrow: 1,
        }}
      >
        <Text>
          Stage {progress.filter(val => (val.progress >= 1)).length} of {progress.length}
        </Text>
        <Text className={`text-4xl mt-2 font-bold`}>
          Fullstack Mobile Engineer Path
        </Text>

        <View className={`mt-7`} style={{ gap: 40 }}>
          <Svg style={StyleSheet.absoluteFill}>
            {chunkArray(progress, 2).map((_, index, rows) => {
              if (index === rows.length - 1) return null; // no path after last row

              const y = getRowY(index);
              const nextY = getRowY(index + 1);

              return (
                <React.Fragment key={index}>
                  {/* Horizontal */}
                  <Line
                    x1={60}
                    y1={y}
                    x2={280}
                    y2={y}
                    stroke="#6B7280"
                    strokeWidth={1}
                    strokeDasharray={"6 6"}
                  />

                  {/* Curved down */}
                  <Path
                    d={`M ${index % 2 !== 0 ? 60 : 280} ${y} C ${index % 2 !== 0 ? -15 : 360} ${y}, ${index % 2 !== 0 ? -15 : 360} ${nextY}, ${index % 2 !== 0 ? 60 : 280} ${nextY}`}
                    stroke="#6B7280"
                    strokeWidth={1}
                    fill="none"
                    strokeDasharray={"6 6"}
                  />
                </React.Fragment>
              )
            })}
          </Svg>

          {chunkArray(progress, 2).map((item, index) => (
            <View
              key={index}
              className={`flex ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"} ${item.length <= 1 ? "justify-center" : "justify-between"} w-[100%] px-4`}
              style={{}}
            >
              {item.map((itm, idx) => {
                const stage = itm.progress === 100 ? "complete" : itm.progress > 0 ? "active" : "inactive";

                return (
                  <View
                    key={idx}
                    className={`${index % 2 === 0 ? "ml-6" : "mr-6"} flex items-center`}
                  >
                    <View
                      className={`${stage !== "complete" && "py-5 border-[3px] px-4"} bg-white rounded-full ${stage === "active" ? "border-[#2467E3]" : "border-[#333]"}`}
                    >
                      <Image
                        source={stage === "complete" ? require(`./assets/images/complete.png`) : stage === "active" ? require(`./assets/images/active.png`) : require(`./assets/images/inactive.png`)}
                        style={{
                          width: 82.19,
                          height: 72
                        }}
                      />
                    </View>

                    <Text className={`text-base font-medium w-[109px] text-center`}>
                      {itm.title}
                    </Text>
                    {!!itm.subtitle && (
                      <Text className={`text-xs font w-[109px] text-center`}>
                        {itm.subtitle}
                      </Text>
                    )}
                  </View>
                )
              })}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
