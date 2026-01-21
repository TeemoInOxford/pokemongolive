"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// 模拟从后端获取的用户数据
const mockUserData = {
  user: {
    status: 1,
    gameValues: {
      codeName: "BNXXXXXXXER",
      locale: {
        country: "US",
        language: "en",
        timezone: "Asia/Shanghai"
      },
      virtualCurrencyList: [
        {
          currencyType: "POKECOIN",
          balance: 4760,
          fiatPurchasedBalance: 4750
        },
        {
          currencyType: "STARDUST",
          balance: 897390,
          fiatPurchasedBalance: 0
        }
      ],
      plfeInstance: 9999,
      email: "nqXXXXXXXX@privaterelay.appleid.com",
      gameValues: "",
      redirectUrl: "",
      rewardSpendState: {
        startTimestampMs: 1767225630000,
        earnedPoints: 1611,
        claimedTierPoints: 0,
        earnedTierPoints: 1500,
        earnedTier: 8
      },
      ageLevel: 2,
      rewardedSpendInfo: {
        gamesiteLoginRewardClaimedTimestampMs: 1754012263941,
        gamesiteLoginRewardAckTimestampMs: 1754571069488
      }
    },
    encryptedBq2HashedUserId: "",
    playerBillingCountry: "US",
    isFirstTimeBuyer: false,
    hasFirstLoginBonus: false,
    playerInfo: {
      displayName: "BNXXXXXER",
      team: "common.team_mystic",
      level: 74
    },
    pgoUserData: {
      level: 74,
      team: 1,
      inventoryStorage: {
        usedSpace: 6401,
        maxSpace: 6500
      },
      pokemonStorage: {
        usedSpace: 4028,
        maxSpace: 4300
      }
    }
  },
  nianticUserToken: ""
};

export default function AccountValuation() {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  const [valuation, setValuation] = useState(0);
  const [estimatedData, setEstimatedData] = useState({
    shinyCount: 0,
    legendaryCount: 0,
    luckyCount: 0,
  });

  useEffect(() => {
    // 模拟从后端API获取数据
    setTimeout(() => {
      setUserData(mockUserData);

      // 根据等级和宝可梦总数估算缺失的数据
      const level = mockUserData.user.playerInfo.level;
      const totalPokemon = mockUserData.user.pgoUserData.pokemonStorage.usedSpace;

      // 估算逻辑：基于等级和总数的合理比例
      const estimatedShiny = Math.floor(totalPokemon * 0.08); // 约8%是闪光
      const estimatedLegendary = Math.floor(totalPokemon * 0.12); // 约12%是传说
      const estimatedLucky = Math.floor(totalPokemon * 0.05); // 约5%是幸运

      setEstimatedData({
        shinyCount: estimatedShiny,
        legendaryCount: estimatedLegendary,
        luckyCount: estimatedLucky,
      });

      // 计算估值
      calculateValuation(mockUserData, estimatedShiny, estimatedLegendary, estimatedLucky);
      setLoading(false);
    }, 1000);
  }, []);

  const calculateValuation = (data: any, shiny: number, legendary: number, lucky: number) => {
    const level = data.user.playerInfo.level;
    const pokemonCount = data.user.pgoUserData.pokemonStorage.usedSpace;
    const pokecoins = data.user.gameValues.virtualCurrencyList.find(
      (c: any) => c.currencyType === "POKECOIN"
    )?.balance || 0;
    const stardust = data.user.gameValues.virtualCurrencyList.find(
      (c: any) => c.currencyType === "STARDUST"
    )?.balance || 0;

    // 估值计算逻辑（参考市场价：Level 40+账号约$500-700，顶级账号$2000-3700）
    // 换算人民币约 3500-26000 元
    const levelValue = level * 25; // 50级 = 1250元
    const pokemonValue = pokemonCount * 0.2; // 4000只 = 800元
    const shinyValue = shiny * 6; // 300只闪光 = 1800元
    const legendaryValue = legendary * 3; // 500只传说 = 1500元
    const luckyValue = lucky * 1.5; // 200只幸运 = 300元
    const stardustValue = stardust * 0.0008; // 90万星尘 = 720元
    const coinsValue = pokecoins * 0.07; // 5000金币 = 350元

    const totalValue =
      levelValue +
      pokemonValue +
      shinyValue +
      legendaryValue +
      luckyValue +
      stardustValue +
      coinsValue;

    setValuation(Math.round(totalValue));
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23] flex items-center justify-center pt-20">
          <div className="text-center">
            <div className="inline-block w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-white text-xl">正在获取账号数据...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!userData) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23] flex items-center justify-center pt-20">
          <div className="text-center">
            <p className="text-red-400 text-xl">无法获取账号数据</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const pokecoins = userData.user.gameValues.virtualCurrencyList.find(
    (c: any) => c.currencyType === "POKECOIN"
  )?.balance || 0;
  const stardust = userData.user.gameValues.virtualCurrencyList.find(
    (c: any) => c.currencyType === "STARDUST"
  )?.balance || 0;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23] relative overflow-hidden pt-20">
        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-yellow-400/40 animate-pulse"
              style={{
                left: `${5 + i * 8}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${2 + (i % 4)}s`,
                top: `${10 + (i * 6) % 80}%`,
              }}
            />
          ))}
        </div>

        <div className="max-w-5xl mx-auto px-6 py-12 relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-yellow-400 via-orange-500 to-red-400 bg-clip-text text-transparent mb-4 drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]">
              Pokémon GO 账号估值
            </h1>
            <p className="text-lg text-gray-400 mb-2">
              训练师：{userData.user.playerInfo.displayName}
            </p>
            <p className="text-sm text-gray-500">
              估值仅供参考
            </p>
          </div>

          {/* Valuation Result */}
          <div className="bg-gradient-to-r from-yellow-400/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-yellow-400/30 mb-8">
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                账号估值
              </h2>
              <div className="inline-block">
                <div className="text-5xl md:text-7xl font-black bg-gradient-to-r from-yellow-400 via-orange-500 to-red-400 bg-clip-text text-transparent mb-2">
                  ¥{valuation.toLocaleString()}
                </div>
                <p className="text-gray-400 text-sm">人民币（参考价格）</p>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* 基础信息 */}
            <div className="bg-[#1a1a2e]/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/10">
              <h3 className="text-xl font-bold text-yellow-400 mb-4">基础信息</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">训练师等级</span>
                  <span className="text-white font-bold text-xl">
                    Lv.{userData.user.playerInfo.level}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">队伍</span>
                  <span className="text-white">
                    {userData.user.playerInfo.team === "common.team_mystic" ? "蓝队 (智慧)" :
                     userData.user.pgoUserData.team === 1 ? "蓝队 (智慧)" : "未知"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">宝可梦数量</span>
                  <span className="text-white font-bold">
                    {userData.user.pgoUserData.pokemonStorage.usedSpace} / {userData.user.pgoUserData.pokemonStorage.maxSpace}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">道具数量</span>
                  <span className="text-white font-bold">
                    {userData.user.pgoUserData.inventoryStorage.usedSpace} / {userData.user.pgoUserData.inventoryStorage.maxSpace}
                  </span>
                </div>
              </div>
            </div>

            {/* 资源信息 */}
            <div className="bg-[#1a1a2e]/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/10">
              <h3 className="text-xl font-bold text-yellow-400 mb-4">资源信息</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">金币</span>
                  <span className="text-yellow-400 font-bold text-xl">
                    {pokecoins.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">星尘</span>
                  <span className="text-purple-400 font-bold text-xl">
                    {stardust.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">奖励积分</span>
                  <span className="text-white font-bold">
                    {userData.user.gameValues.rewardSpendState.earnedPoints}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">奖励等级</span>
                  <span className="text-white font-bold">
                    Tier {userData.user.gameValues.rewardSpendState.earnedTier}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 估算的宝可梦数据 */}
          <div className="bg-[#1a1a2e]/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/10 mb-8">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              宝可梦统计 <span className="text-sm text-gray-500">(基于等级和总数估算)</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#0f0f23]/50 rounded-lg p-4 text-center">
                <div className="text-yellow-400 text-3xl font-bold mb-1">
                  {userData.user.pgoUserData.pokemonStorage.usedSpace}
                </div>
                <div className="text-gray-400 text-sm">总数</div>
              </div>
              <div className="bg-[#0f0f23]/50 rounded-lg p-4 text-center">
                <div className="text-pink-400 text-3xl font-bold mb-1">
                  ~{estimatedData.shinyCount}
                </div>
                <div className="text-gray-400 text-sm">闪光</div>
              </div>
              <div className="bg-[#0f0f23]/50 rounded-lg p-4 text-center">
                <div className="text-purple-400 text-3xl font-bold mb-1">
                  ~{estimatedData.legendaryCount}
                </div>
                <div className="text-gray-400 text-sm">传说</div>
              </div>
              <div className="bg-[#0f0f23]/50 rounded-lg p-4 text-center">
                <div className="text-orange-400 text-3xl font-bold mb-1">
                  ~{estimatedData.luckyCount}
                </div>
                <div className="text-gray-400 text-sm">幸运</div>
              </div>
            </div>
          </div>

          {/* 估值说明 */}
          <div className="bg-[#1a1a2e]/60 backdrop-blur-sm rounded-xl p-6 border border-white/5">
            <h3 className="text-lg font-bold text-white mb-3">估值说明</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>• 估值基于训练师等级、宝可梦数量、资源等多个维度综合计算</li>
              <li>• 闪光、传说、幸运宝可梦数量为系统估算值（标记为 ~）</li>
              <li>• 实际价格可能因市场行情、稀有宝可梦种类等因素而有所不同</li>
              <li>• 此估值仅供参考，不构成任何交易建议</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
