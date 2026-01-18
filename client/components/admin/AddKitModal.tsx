'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Upload, Plus, Loader2 } from 'lucide-react';
import styles from './AddKitModal.module.css';
import { useProductStore } from '@/store/useProductStore';
import Image from 'next/image';
import toast from 'react-hot-toast';

interface AddKitModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddKitModal({ isOpen, onClose }: AddKitModalProps) {
    const { addProduct, fetchFormOptions } = useProductStore();
    const [activeTab, setActiveTab] = useState<'info' | 'categorization' | 'images' | 'pricing' | 'inventory'>('info');
    const [isLoading, setIsLoading] = useState(false);
    const [options, setOptions] = useState<any>(null);

    // Preview states
    const [previews, setPreviews] = useState<{
        thumbnail: string;
        back: string;
        gallery: string[];
    }>({ thumbnail: '', back: '', gallery: [] });

    // File states
    const [files, setFiles] = useState<{
        thumbnail: File | null;
        back: File | null;
        gallery: File[];
    }>({ thumbnail: null, back: null, gallery: [] });

    const fileInputRef = useRef<HTMLInputElement>(null);
    const backImageDataRef = useRef<HTMLInputElement>(null);
    const galleryDataRef = useRef<HTMLInputElement>(null);

    // Form Data
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        active: true,
        price: '',
        customization_price: '500',
        club_id: '',
        season_id: '',
        kit_category_id: '',
        kit_type_id: '',
        product_category_id: '',
        badges: [] as string[],
        inventory: {} as Record<string, Record<string, number>> // branchId -> size -> qty
    });

    const availableSizes = options?.product_categories?.find((c: any) => c.id === formData.product_category_id)?.valid_sizes || ['S', 'M', 'L', 'XL', 'XXL'];

    const resetFormData = () => {
        setFormData({
            name: '',
            description: '',
            active: true,
            price: '',
            customization_price: '500',
            club_id: '',
            season_id: '',
            kit_category_id: '',
            kit_type_id: '',
            product_category_id: '',
            badges: [],
            inventory: {}
        });
        setFiles({ thumbnail: null, back: null, gallery: [] });
        setPreviews({ thumbnail: '', back: '', gallery: [] });
        setActiveTab('info');
    };

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            resetFormData();
            // Fetch options when opening
            fetchFormOptions().then(setOptions);
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleFileChange = (type: 'thumbnail' | 'back' | 'gallery') => (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            if (type === 'gallery') {
                const newFiles = Array.from(e.target.files);
                setFiles(prev => ({ ...prev, gallery: [...prev.gallery, ...newFiles] }));
                setPreviews(prev => ({
                    ...prev,
                    gallery: [...prev.gallery, ...newFiles.map(f => URL.createObjectURL(f))]
                }));
            } else {
                const file = e.target.files[0];
                setFiles(prev => ({ ...prev, [type]: file }));
                setPreviews(prev => ({ ...prev, [type]: URL.createObjectURL(file) }));
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const data = new FormData();
            data.append('product[name]', formData.name);
            data.append('product[description]', formData.description);
            data.append('product[price]', String(Number(formData.price) * 100));
            data.append('product[customization_price]', String(Number(formData.customization_price) * 100));
            data.append('product[active]', String(formData.active));

            if (formData.club_id) data.append('product[club_id]', formData.club_id);
            if (formData.season_id) data.append('product[season_id]', formData.season_id);
            if (formData.kit_category_id) data.append('product[kit_category_id]', formData.kit_category_id);
            if (formData.kit_type_id) data.append('product[kit_type_id]', formData.kit_type_id);
            if (formData.product_category_id) data.append('product[product_category_id]', formData.product_category_id);

            // Badges
            formData.badges.forEach((badge, index) => {
                data.append(`product[product_badges_attributes][${index}][badge_type]`, badge);
            });

            // Inventory
            let invIndex = 0;
            Object.entries(formData.inventory).forEach(([branchId, sizes]) => {
                Object.entries(sizes).forEach(([size, qty]) => {
                    data.append(`product[inventory_records_attributes][${invIndex}][branch_id]`, branchId);
                    data.append(`product[inventory_records_attributes][${invIndex}][size]`, size);
                    data.append(`product[inventory_records_attributes][${invIndex}][quantity]`, String(qty));
                    invIndex++;
                });
            });

            if (files.thumbnail) data.append('product[thumbnail_image]', files.thumbnail);
            if (files.back) data.append('product[back_image]', files.back);
            files.gallery.forEach(file => {
                data.append('product[gallery_images][]', file);
            });

            await addProduct(data);
            toast.success('Product created successfully');
            onClose();
            resetFormData();
        } catch (error) {
            console.error('Failed to create kit', error);
        } finally {
            setIsLoading(false);
        }
    };

    const tabs = [
        { id: 'info', label: 'Basic Info' },
        { id: 'categorization', label: 'Categorization' },
        { id: 'images', label: 'Images' },
        { id: 'pricing', label: 'Pricing & Badges' },
        { id: 'inventory', label: 'Inventory' }
    ] as const;


    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <header className={styles.header}>
                    <h2>Add New <span className="text-accent">Kit</span></h2>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={20} />
                    </button>
                </header>

                <nav className={styles.tabs}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab(tab.id as any)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>

                <form onSubmit={handleSubmit} className={styles.formContent}>
                    {activeTab === 'info' && (
                        <div className={styles.tabPane}>
                            <div className={styles.inputGroup}>
                                <label>Product Name <span className="text-accent">*</span></label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Manchester United Home 24/25"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Description</label>
                                <textarea
                                    rows={4}
                                    placeholder="Product details and features..."
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div className={styles.checkboxGroup}>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        checked={formData.active}
                                        onChange={e => setFormData({ ...formData, active: e.target.checked })}
                                    />
                                    <span>Active Product</span>
                                </label>
                            </div>
                        </div>
                    )}

                    {activeTab === 'categorization' && (
                        <div className={styles.tabPane}>
                            <div className={styles.grid}>
                                <div className={styles.inputGroup}>
                                    <label>Club <span className="text-accent">*</span></label>
                                    <select
                                        required
                                        value={formData.club_id}
                                        onChange={e => setFormData({ ...formData, club_id: e.target.value })}
                                    >
                                        <option value="">Select Club</option>
                                        {options?.clubs.map((c: any) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Season <span className="text-accent">*</span></label>
                                    <select
                                        required
                                        value={formData.season_id}
                                        onChange={e => setFormData({ ...formData, season_id: e.target.value })}
                                    >
                                        <option value="">Select Season</option>
                                        {options?.seasons.map((s: any) => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className={styles.grid}>
                                <div className={styles.inputGroup}>
                                    <label>Kit Category <span className="text-accent">*</span></label>
                                    <select
                                        required
                                        value={formData.kit_category_id}
                                        onChange={e => {
                                            const id = e.target.value;
                                            setFormData({ ...formData, kit_category_id: id, kit_type_id: '' });
                                        }}
                                    >
                                        <option value="">Select Category</option>
                                        {options?.kit_categories.map((c: any) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Kit Type</label>
                                    <select
                                        value={formData.kit_type_id}
                                        onChange={e => setFormData({ ...formData, kit_type_id: e.target.value })}
                                        disabled={!formData.kit_category_id}
                                    >
                                        <option value="">Select Type</option>
                                        {options?.kit_categories.find((c: any) => c.id === formData.kit_category_id)?.kit_types.map((t: any) => (
                                            <option key={t.id} value={t.id}>{t.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Product Category <span className="text-accent">*</span></label>
                                <select
                                    required
                                    value={formData.product_category_id}
                                    onChange={e => setFormData({ ...formData, product_category_id: e.target.value })}
                                >
                                    <option value="">Select Category</option>
                                    {options?.product_categories.map((c: any) => (
                                        <option key={c.id} value={c.id}>{c.name} ({c.age_group})</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {activeTab === 'images' && (
                        <div className={styles.tabPane}>
                            <div className={styles.imageGrid}>
                                <div className={styles.imageUpload}>
                                    <label>Front Pattern (Thumbnail) <span className="text-accent">*</span></label>
                                    <div
                                        className={styles.dropZone}
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        {previews.thumbnail ? (
                                            <Image src={previews.thumbnail} alt="Front" fill className={styles.imgPreview} />
                                        ) : (
                                            <><Plus size={24} /> Upload</>
                                        )}
                                    </div>
                                    <input type="file" hidden ref={fileInputRef} onChange={handleFileChange('thumbnail')} />
                                </div>
                                <div className={styles.imageUpload}>
                                    <label>Back Pattern</label>
                                    <div
                                        className={styles.dropZone}
                                        onClick={() => backImageDataRef.current?.click()}
                                    >
                                        {previews.back ? (
                                            <Image src={previews.back} alt="Back" fill className={styles.imgPreview} />
                                        ) : (
                                            <><Plus size={24} /> Upload</>
                                        )}
                                    </div>
                                    <input type="file" hidden ref={backImageDataRef} onChange={handleFileChange('back')} />
                                </div>
                            </div>
                            <div className={styles.galleryUpload}>
                                <label>Gallery Images</label>
                                <div className={styles.galleryGrid}>
                                    {previews.gallery.map((url, i) => (
                                        <div key={i} className={styles.galleryItem}>
                                            <Image src={url} alt={`G${i}`} fill className={styles.imgPreview} />
                                        </div>
                                    ))}
                                    <div
                                        className={styles.addGallery}
                                        onClick={() => galleryDataRef.current?.click()}
                                    >
                                        <Plus size={20} />
                                    </div>
                                    <input type="file" hidden multiple ref={galleryDataRef} onChange={handleFileChange('gallery')} />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'pricing' && (
                        <div className={styles.tabPane}>
                            <div className={styles.grid}>
                                <div className={styles.inputGroup}>
                                    <label>Base Price (ETB) <span className="text-accent">*</span></label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <label>Customization (ETB)</label>
                                    <input
                                        type="number"
                                        value={formData.customization_price}
                                        onChange={e => setFormData({ ...formData, customization_price: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className={styles.badgesSection}>
                                <label>Badges</label>
                                <div className={styles.badgeGrid}>
                                    {['new', 'best_seller', 'sale', 'limited_edition'].map(type => (
                                        <label key={type} className={styles.badgeCheckbox}>
                                            <input
                                                type="checkbox"
                                                checked={formData.badges.includes(type)}
                                                onChange={e => {
                                                    const newBadges = e.target.checked
                                                        ? [...formData.badges, type]
                                                        : formData.badges.filter(b => b !== type);
                                                    setFormData({ ...formData, badges: newBadges });
                                                }}
                                            />
                                            <span>{type.replace('_', ' ')}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'inventory' && (
                        <div className={styles.tabPane}>
                            <div className={styles.inventoryTableWrapper}>
                                <table className={styles.inventoryTable}>
                                    <thead>
                                        <tr>
                                            <th>Branch</th>
                                            {availableSizes.map((s: string) => <th key={s}>{s}</th>)}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {options?.branches.map((branch: any) => (
                                            <tr key={branch.id}>
                                                <td>{branch.name}</td>
                                                {availableSizes.map((size: string) => (
                                                    <td key={size}>
                                                        <input
                                                            type="number"
                                                            className={styles.stockInput}
                                                            value={formData.inventory[branch.id]?.[size] || ''}
                                                            onChange={e => {
                                                                const qty = parseInt(e.target.value) || 0;
                                                                setFormData({
                                                                    ...formData,
                                                                    inventory: {
                                                                        ...formData.inventory,
                                                                        [branch.id]: {
                                                                            ...formData.inventory[branch.id],
                                                                            [size]: qty
                                                                        }
                                                                    }
                                                                });
                                                            }}
                                                        />
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    <footer className={styles.footer}>
                        <div className={styles.btnGroup}>
                            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                            {activeTab !== 'inventory' ? (
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => {
                                        const currentIndex = tabs.findIndex(t => t.id === activeTab);
                                        if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1].id as any);
                                    }}
                                >
                                    Next Step
                                </button>
                            ) : (
                                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                                    {isLoading ? <Loader2 className="animate-spin" size={18} /> : 'Create Kit'}
                                </button>
                            )}
                        </div>
                    </footer>
                </form>
            </div>
        </div>
    );
}
