import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Trash2, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end"
        >
            <h1 className="text-4xl md:text-5xl font-bold uppercase text-white tracking-tighter">Your <span className="text-purple-600">Selection</span></h1>
            <Link to="/" className="text-xs uppercase tracking-widest text-neutral-500 hover:text-white transition-colors mb-2">Continue Shopping</Link>
        </motion.div>

        {items.length === 0 ? (
            <div className="text-center py-24 border border-white/5 bg-neutral-900/20">
                <p className="text-neutral-500 uppercase tracking-widest mb-8">Your cart is empty</p>
                <Link to="/" className="inline-block border border-purple-600 text-purple-400 px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all">
                    Browse Parts
                </Link>
            </div>
        ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <motion.div 
                            layout
                            key={item.id} 
                            className="flex flex-col md:flex-row gap-6 bg-neutral-900/30 border border-white/5 p-4 items-center"
                        >
                            <div className="w-full md:w-32 aspect-square bg-neutral-900 relative overflow-hidden">
                                <ImageWithFallback src={item.imageSrc} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            
                            <div className="flex-1 w-full text-center md:text-left">
                                <p className="text-purple-500 text-[10px] uppercase tracking-widest font-bold mb-1">{item.category}</p>
                                <h3 className="text-white font-medium tracking-wide mb-2">{item.name}</h3>
                                <p className="text-neutral-400 font-mono text-sm">{item.price}</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-white/10">
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="px-3 py-1 text-white hover:bg-white/10 transition-colors"
                                    >-</button>
                                    <span className="px-3 py-1 text-white font-mono text-sm min-w-[30px] text-center">{item.quantity}</span>
                                    <button 
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="px-3 py-1 text-white hover:bg-white/10 transition-colors"
                                    >+</button>
                                </div>
                                <button 
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-neutral-600 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-neutral-900/50 border border-white/10 p-8 sticky top-32">
                        <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-6">Summary</h3>
                        
                        <div className="flex justify-between text-sm text-neutral-400 mb-4">
                            <span>Subtotal</span>
                            <span className="font-mono text-white">{formatPrice(totalPrice)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-neutral-400 mb-8 pb-8 border-b border-white/10">
                            <span>Shipping</span>
                            <span className="font-mono text-white">Calculated at checkout</span>
                        </div>
                        
                        <div className="flex justify-between text-xl font-bold text-white mb-8">
                            <span>Total</span>
                            <span className="font-mono">{formatPrice(totalPrice)}</span>
                        </div>

                        <button className="w-full bg-white text-black py-4 font-bold uppercase tracking-[0.2em] hover:bg-purple-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 mb-8">
                            Checkout <ArrowRight className="w-4 h-4" />
                        </button>

                        <div className="bg-purple-900/10 border border-purple-500/20 p-4 rounded">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="w-5 h-5 text-purple-500 shrink-0 mt-1" />
                                <p className="text-[10px] leading-relaxed text-neutral-300">
                                    <span className="block font-bold text-purple-400 mb-1 uppercase tracking-wider">Transaction Guarantee</span>
                                    親権者による法務・会計管理体制に基づき、安全な取引を保証します。
                                    <br/><span className="text-neutral-500 mt-1 block">(We guarantee safe transactions based on our legal and accounting management system.)</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};